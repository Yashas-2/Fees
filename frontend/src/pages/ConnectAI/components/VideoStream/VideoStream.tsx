import React, { useRef, useEffect, useState } from 'react';
import { Video, VideoOff, Mic, MicOff, AlertCircle, RefreshCw } from 'lucide-react';
import './VideoStream.css';

interface VideoStreamProps {
  userId: string;
  isLocalStream?: boolean;
  isCameraOn: boolean;
  isMicOn: boolean;
  isSpeaking?: boolean;
  onVideoError?: (error: string) => void;
  onVideoSuccess?: () => void;
  className?: string;
}

interface MediaDeviceError {
  name: string;
  message: string;
  constraint?: string;
}

const VideoStream: React.FC<VideoStreamProps> = ({
  userId,
  isLocalStream = false,
  isCameraOn,
  isMicOn,
  isSpeaking = false,
  onVideoError,
  onVideoSuccess,
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasPermissions, setHasPermissions] = useState<boolean | null>(null);
  const [deviceAvailable, setDeviceAvailable] = useState<boolean | null>(null);

  // Check device availability
  const checkDeviceAvailability = async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasCamera = devices.some(device => device.kind === 'videoinput');
      const hasMicrophone = devices.some(device => device.kind === 'audioinput');
      
      setDeviceAvailable(hasCamera);
      
      if (!hasCamera) {
        return { hasCamera: false, hasMicrophone, error: 'No camera device found on this system' };
      }
      
      if (!hasMicrophone && isMicOn) {
        console.warn('No microphone device found on this system');
      }
      
      return { hasCamera, hasMicrophone, error: null };
    } catch (err) {
      console.error('Error checking device availability:', err);
      const errorMsg = 'Unable to check device availability';
      setDeviceAvailable(false);
      return { hasCamera: false, hasMicrophone: false, error: errorMsg };
    }
  };

  // Check permissions
  const checkPermissions = async () => {
    try {
      // Check if permissions API is available
      if ('permissions' in navigator) {
        const cameraPermission = await navigator.permissions.query({ name: 'camera' as PermissionName });
        const micPermission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        
        const cameraGranted = cameraPermission.state === 'granted';
        const micGranted = micPermission.state === 'granted';
        
        setHasPermissions(cameraGranted && (!isMicOn || micGranted));
        
        return {
          camera: cameraGranted,
          microphone: micGranted,
          canProceed: cameraGranted && (!isMicOn || micGranted)
        };
      }
      
      // Fallback: assume we need to request permissions
      return { camera: false, microphone: false, canProceed: false };
    } catch (err) {
      console.error('Error checking permissions:', err);
      return { camera: false, microphone: false, canProceed: false };
    }
  };

  const startCamera = async () => {
    console.log(`startCamera called - isCameraOn: ${isCameraOn}, isLocalStream: ${isLocalStream}, userId: ${userId}`);
    
    if (!isCameraOn) {
      console.log('Camera not on, returning');
      return;
    }
    
    // Only request real camera for current user (local stream)
    if (!isLocalStream) {
      console.log('Not local stream, showing placeholder');
      // For other users, we would receive their stream from WebRTC
      // For now, show a mock video or placeholder
      return;
    }
    
      console.log('Starting camera for local user...');
    setIsLoading(true);
    setError(null);

    try {
      // Skip device checks for now and try direct camera access
      console.log('Attempting direct camera access...');
      
      // Most basic camera request
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: true,
        audio: false 
      });
      
      console.log(' Camera stream obtained:', mediaStream);
      console.log('Video tracks:', mediaStream.getVideoTracks());
      
      setStream(mediaStream);
      setHasPermissions(true);
      
      if (videoRef.current) {
        console.log(' Setting video source...');
        videoRef.current.srcObject = mediaStream;
        videoRef.current.muted = true;
        
        // Force video to be visible
        videoRef.current.style.display = 'block';
        videoRef.current.style.width = '100%';
        videoRef.current.style.height = '100%';
        videoRef.current.style.backgroundColor = 'blue'; // Temp debug
        
        try {
          await videoRef.current.play();
          console.log(' Video playing successfully');
        } catch (playError) {
          console.error(' Video play error:', playError);
        }
      } else {
        console.error(' Video ref is null!');
      }
      
      onVideoSuccess?.();
      setIsLoading(false);
      
    } catch (err) {
      console.error(' Camera error:', err);
      let errorMessage = 'Camera failed to start';
      
      if (err instanceof Error) {
        errorMessage = `Camera error: ${err.message}`;
      }
      
      setError(errorMessage);
      onVideoError?.(errorMessage);
      setIsLoading(false);
    }
  };

  const startCameraDetailed = async () => {
    console.log('Starting detailed camera process...');
    setIsLoading(true);
    setError(null);

    try {
      // Check permissions
      const permissions = await checkPermissions();
      
      // Start with simple constraints, then try more complex ones
      let constraints: MediaStreamConstraints = {
        video: true,
        audio: false // Start with video only to avoid audio conflicts
      };

      console.log('Requesting media with constraints:', constraints);
      let mediaStream;
      
      try {
        mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
        console.log('Media stream obtained successfully:', mediaStream);
      } catch (simpleError) {
        console.log('Simple constraints failed, trying basic video only');
        // Fallback to most basic video
        constraints = { video: { facingMode: 'user' }, audio: false };
        mediaStream = await navigator.mediaDevices.getUserMedia(constraints);
      }

      setStream(mediaStream);
      setHasPermissions(true);
      
      if (videoRef.current) {
        console.log('Setting video source...');
        videoRef.current.srcObject = mediaStream;
        videoRef.current.muted = true; // Prevent feedback for local stream
        
        // Add event listeners to debug video loading
        videoRef.current.onloadedmetadata = () => {
          console.log('Video metadata loaded');
          videoRef.current?.play().then(() => {
            console.log('Video started playing successfully');
          }).catch(e => {
            console.error('Video play failed:', e);
          });
        };
        
        videoRef.current.onerror = (e) => {
          console.error('Video element error:', e);
        };
      } else {
        console.error('Video ref is null!');
      }
      
      onVideoSuccess?.();
    } catch (err) {
      console.error('Camera access error:', err);
      
      let errorMessage = 'Unable to access camera';
      
      if (err instanceof Error) {
        const mediaError = err as MediaDeviceError;
        
        switch (mediaError.name) {
          case 'NotFoundError':
          case 'DevicesNotFoundError':
            errorMessage = 'No camera device found. Please connect a camera and refresh.';
            setDeviceAvailable(false);
            break;
          case 'NotReadableError':
          case 'TrackStartError':
            errorMessage = 'Camera is being used by another application. Please close other apps and try again.';
            break;
          case 'OverconstrainedError':
            errorMessage = 'Camera does not meet the required specifications. Try a different camera.';
            break;
          case 'NotAllowedError':
          case 'PermissionDeniedError':
            errorMessage = 'Camera permission denied. Please allow camera access in your browser settings.';
            setHasPermissions(false);
            break;
          case 'TypeError':
            errorMessage = 'Invalid camera configuration. Please refresh and try again.';
            break;
          case 'AbortError':
            errorMessage = 'Camera access was interrupted. Please try again.';
            break;
          case 'SecurityError':
            errorMessage = 'Camera access blocked due to security settings. Please check your browser security settings.';
            break;
          default:
            errorMessage = `Camera error: ${mediaError.message || 'Unknown error occurred'}`;
        }
      }
      
      setError(errorMessage);
      onVideoError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => {
        track.stop();
      });
      setStream(null);
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    
    setError(null);
  };

  const retryCamera = () => {
    stopCamera();
    setTimeout(() => {
      startCamera();
    }, 100);
  };

  // Start/stop camera stream
  useEffect(() => {
    console.log(`VideoStream effect - userId: ${userId}, isLocalStream: ${isLocalStream}, isCameraOn: ${isCameraOn}`);
    
    if (isCameraOn && isLocalStream) {
      console.log(`Starting camera for user ${userId}`);
      startCamera();
    } else {
      console.log(`Stopping camera for user ${userId}`);
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isCameraOn, isLocalStream]);

  // Update audio track when mic state changes
  useEffect(() => {
    if (stream && isLocalStream) {
      const audioTracks = stream.getAudioTracks();
      audioTracks.forEach(track => {
        track.enabled = isMicOn;
      });
    }
  }, [isMicOn, stream, isLocalStream]);

  return (
    <div className={`video-stream-container ${className} ${isSpeaking ? 'speaking' : ''}`}>
      {isLoading && (
        <div className="video-loading">
          <div className="loading-spinner"></div>
          <span>Starting camera...</span>
        </div>
      )}

      {error && (
        <div className="video-error">
          <AlertCircle size={24} />
          <div className="error-content">
            <span className="error-title">Camera Error</span>
            <span className="error-message">{error}</span>
            <button 
              className="retry-btn"
              onClick={retryCamera}
              disabled={isLoading}
            >
              <RefreshCw size={14} />
              {isLoading ? 'Connecting...' : 'Try Again'}
            </button>
          </div>
        </div>
      )}

      {isCameraOn && !error && !isLoading ? (
        isLocalStream ? (
          // Local user - show real video from camera
          <div className="local-video-container">
            <video
              ref={videoRef}
              className="video-element"
              autoPlay
              muted={true} // Always mute local video to prevent feedback
              playsInline
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div className="video-debug-overlay">
              <span>Local Video - {stream ? 'Stream Active' : 'No Stream'}</span>
              <button 
                onClick={retryCamera}
                style={{ 
                  marginTop: '2px', 
                  padding: '2px 4px', 
                  fontSize: '8px',
                  background: 'rgba(255,255,255,0.8)',
                  color: 'black',
                  border: 'none',
                  borderRadius: '2px',
                  cursor: 'pointer'
                }}
              >
                Retry Cam
              </button>
            </div>
          </div>
        ) : (
          // Remote user - show mock video for now (will be WebRTC stream later)
          <div className="remote-video-placeholder">
            <Video size={48} />
            <span>Remote Video</span>
            <div className="user-id-debug">User: {userId}</div>
          </div>
        )
      ) : !error && !isLoading ? (
        <div className="video-placeholder">
          <VideoOff size={48} />
          <span>Camera Off</span>
        </div>
      ) : null}

      {/* Audio/Speaking Indicator */}
      <div className={`audio-indicator ${isSpeaking ? 'speaking' : ''}`}>
        {isMicOn ? (
          <Mic size={16} className={isSpeaking ? 'speaking-mic' : ''} />
        ) : (
          <MicOff size={16} />
        )}
      </div>

      {/* Speaking Animation */}
      {isSpeaking && (
        <div className="speaking-animation">
          <div className="speaking-wave"></div>
          <div className="speaking-wave"></div>
          <div className="speaking-wave"></div>
        </div>
      )}
    </div>
  );
};

export default VideoStream;