import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Mic, MicOff, AlertTriangle } from 'lucide-react';

interface AudioManagerProps {
  userId: string;
  userName: string;
  isMicOn: boolean;
  onSpeechDetected?: (text: string, userId: string, userName: string) => void;
  onSpeakingStatusChange?: (isSpeaking: boolean) => void;
  onMicError?: (error: string) => void;
  onMicSuccess?: () => void;
  className?: string;
}

interface SpeechRecognitionEvent extends Event {
  readonly results: SpeechRecognitionResultList;
  readonly resultIndex: number;
}

interface SpeechRecognitionError extends Event {
  readonly error: string;
  readonly message: string;
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onstart: ((this: SpeechRecognition, ev: Event) => any) | null;
  onend: ((this: SpeechRecognition, ev: Event) => any) | null;
  onresult: ((this: SpeechRecognition, ev: SpeechRecognitionEvent) => any) | null;
  onerror: ((this: SpeechRecognition, ev: SpeechRecognitionError) => any) | null;
}

declare global {
  interface Window {
    SpeechRecognition: typeof SpeechRecognition;
    webkitSpeechRecognition: typeof SpeechRecognition;
  }
}

const AudioManager: React.FC<AudioManagerProps> = ({
  userId,
  userName,
  isMicOn,
  onSpeechDetected,
  onSpeakingStatusChange,
  onMicError,
  onMicSuccess,
  className = '',
}) => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [micAvailable, setMicAvailable] = useState<boolean | null>(null);
  const [micPermission, setMicPermission] = useState<boolean | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Check for microphone device availability
  const checkMicAvailability = useCallback(async () => {
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const hasMicrophone = devices.some(device => device.kind === 'audioinput');
      
      setMicAvailable(hasMicrophone);
      
      if (!hasMicrophone) {
        const errorMsg = 'No microphone device found on this system';
        setError(errorMsg);
        onMicError?.(errorMsg);
        return false;
      }
      
      return true;
    } catch (err) {
      console.error('Error checking microphone availability:', err);
      const errorMsg = 'Unable to check microphone availability';
      setError(errorMsg);
      onMicError?.(errorMsg);
      setMicAvailable(false);
      return false;
    }
  }, [onMicError]);

  // Check microphone permissions
  const checkMicPermissions = useCallback(async () => {
    try {
      if ('permissions' in navigator) {
        const micPermission = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        const granted = micPermission.state === 'granted';
        setMicPermission(granted);
        return granted;
      }
      
      // Fallback: assume we need to request permissions
      return false;
    } catch (err) {
      console.error('Error checking microphone permissions:', err);
      return false;
    }
  }, []);

  // Check for speech recognition support
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const supported = !!SpeechRecognition;
    setSpeechSupported(supported);
    
    if (!supported) {
      setError('Speech recognition not supported in this browser');
    }
  }, []);

  // Initialize speech recognition
  useEffect(() => {
    if (!speechSupported || !isMicOn) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
      console.log('Speech recognition started');
    };

    recognition.onend = () => {
      setIsListening(false);
      console.log('Speech recognition ended');
      
      // Auto-restart if mic is still on
      if (isMicOn && speechSupported) {
        setTimeout(() => {
          try {
            recognition.start();
          } catch (err) {
            console.log('Speech recognition restart failed:', err);
          }
        }, 100);
      }
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      // Send final transcript to chat
      if (finalTranscript.trim() && onSpeechDetected) {
        onSpeechDetected(finalTranscript.trim(), userId, userName);
      }
    };

    recognition.onerror = (event: SpeechRecognitionError) => {
      console.error('Speech recognition error:', event.error);
      
      let errorMessage = 'Speech recognition error';
      switch (event.error) {
        case 'not-allowed':
          errorMessage = 'Microphone permission denied for speech recognition';
          setMicPermission(false);
          break;
        case 'no-speech':
          errorMessage = 'No speech detected';
          break;
        case 'audio-capture':
          errorMessage = 'Audio capture failed - microphone may be in use';
          break;
        case 'network':
          errorMessage = 'Network error during speech recognition';
          break;
        case 'service-not-allowed':
          errorMessage = 'Speech recognition service not allowed';
          break;
        default:
          errorMessage = `Speech recognition error: ${event.error}`;
      }
      
      setError(errorMessage);
      onMicError?.(errorMessage);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [speechSupported, isMicOn, userId, userName, onSpeechDetected, onMicError]);

  // Start/stop speech recognition based on mic state
  useEffect(() => {
    if (!recognitionRef.current) return;

    if (isMicOn && speechSupported && micAvailable && !error) {
      try {
        recognitionRef.current.start();
      } catch (err) {
        console.log('Speech recognition start failed:', err);
      }
    } else {
      recognitionRef.current.stop();
    }
  }, [isMicOn, speechSupported, micAvailable, error]);

  // Audio level detection for speaking indicator
  const startAudioAnalysis = useCallback(async () => {
    try {
      // First check device availability
      const deviceAvailable = await checkMicAvailability();
      if (!deviceAvailable) return;

      // Check permissions
      const hasPermission = await checkMicPermissions();
      
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      });
      
      streamRef.current = stream;
      setMicPermission(true);
      setError(null);
      onMicSuccess?.();

      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = audioContext.createAnalyser();
      const microphone = audioContext.createMediaStreamSource(stream);

      analyser.smoothingTimeConstant = 0.8;
      analyser.fftSize = 1024;

      microphone.connect(analyser);

      audioContextRef.current = audioContext;
      analyserRef.current = analyser;
      microphoneRef.current = microphone;

      detectSpeaking();
    } catch (err) {
      console.error('Error accessing microphone for audio analysis:', err);
      
      let errorMessage = 'Unable to access microphone';
      
      if (err instanceof Error) {
        switch (err.name) {
          case 'NotFoundError':
          case 'DevicesNotFoundError':
            errorMessage = 'No microphone device found';
            setMicAvailable(false);
            break;
          case 'NotAllowedError':
          case 'PermissionDeniedError':
            errorMessage = 'Microphone permission denied. Please allow microphone access in your browser settings.';
            setMicPermission(false);
            break;
          case 'NotReadableError':
            errorMessage = 'Microphone is being used by another application';
            break;
          case 'OverconstrainedError':
            errorMessage = 'Microphone does not meet requirements';
            break;
          default:
            errorMessage = `Microphone error: ${err.message}`;
        }
      }
      
      setError(errorMessage);
      onMicError?.(errorMessage);
    }
  }, [checkMicAvailability, checkMicPermissions, onMicError, onMicSuccess]);

  const stopAudioAnalysis = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }

    if (audioContextRef.current) {
      audioContextRef.current.close();
    }

    setIsSpeaking(false);
    setAudioLevel(0);
  }, []);

  const detectSpeaking = useCallback(() => {
    if (!analyserRef.current) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    analyserRef.current.getByteFrequencyData(dataArray);

    // Calculate average audio level
    const average = dataArray.reduce((sum, value) => sum + value, 0) / bufferLength;
    setAudioLevel(average);

    // Determine if speaking (threshold can be adjusted)
    const speakingThreshold = 30;
    const currentlySpeaking = average > speakingThreshold;
    
    if (currentlySpeaking !== isSpeaking) {
      setIsSpeaking(currentlySpeaking);
      onSpeakingStatusChange?.(currentlySpeaking);
    }

    animationFrameRef.current = requestAnimationFrame(detectSpeaking);
  }, [isSpeaking, onSpeakingStatusChange]);

  // Start/stop audio analysis based on mic state
  useEffect(() => {
    if (isMicOn) {
      startAudioAnalysis();
    } else {
      stopAudioAnalysis();
    }

    return () => {
      stopAudioAnalysis();
    };
  }, [isMicOn, startAudioAnalysis, stopAudioAnalysis]);

  return (
    <div className={`audio-manager ${className}`}>
      {/* Error Display */}
      {error && (
        <div className="audio-error">
          <AlertTriangle size={12} />
          <span className="error-text">{error}</span>
        </div>
      )}

      {/* Audio Level Visualizer */}
      {isMicOn && !error && (
        <div className="audio-visualizer">
          <div 
            className="audio-level-bar"
            style={{ 
              height: `${Math.min(audioLevel * 2, 100)}%`,
              backgroundColor: isSpeaking ? '#22c55e' : '#6b7280'
            }}
          />
        </div>
      )}

      {/* Status Indicators */}
      <div className="audio-status">
        {isMicOn ? (
          <Mic 
            size={16} 
            className={`mic-icon ${isSpeaking ? 'speaking' : ''} ${error ? 'error' : ''}`} 
          />
        ) : (
          <MicOff size={16} className="mic-icon muted" />
        )}
        
        {speechSupported && isMicOn && !error && (
          <span className={`listening-indicator ${isListening ? 'active' : ''}`}>
            {isListening ? 'Listening...' : 'Ready'}
          </span>
        )}
      </div>
    </div>
  );
};

export default AudioManager;