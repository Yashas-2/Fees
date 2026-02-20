import React, { useRef, useEffect, useState } from 'react';

const SimpleVideoTest: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isOn, setIsOn] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    try {
      console.log('SimpleVideoTest: Starting camera...');
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      setStream(mediaStream);
      
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
      setIsOn(true);
      console.log('SimpleVideoTest: Camera started successfully');
    } catch (error) {
      console.error('SimpleVideoTest: Camera error:', error);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setIsOn(false);
  };

  return (
    <div style={{ 
      position: 'absolute', 
      top: 0, 
      left: 0, 
      width: '100%', 
      height: '100%',
      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      zIndex: 30
    }}>
      <video
        ref={videoRef}
        style={{ 
          width: '80%', 
          height: '60%', 
          backgroundColor: 'black',
          borderRadius: '8px'
        }}
        muted
        playsInline
      />
      <button 
        onClick={isOn ? stopCamera : startCamera}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          fontSize: '14px',
          background: isOn ? '#ff4757' : '#2ed573',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        {isOn ? 'Stop Camera' : 'Start Camera'}
      </button>
      <div style={{ marginTop: '5px', fontSize: '12px' }}>
        Direct Camera Test - Status: {isOn ? 'ON' : 'OFF'}
      </div>
    </div>
  );
};

export default SimpleVideoTest;