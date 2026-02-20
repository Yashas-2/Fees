// VoicePlayer.tsx
// Component to play a given audio blob or URL.
import React, { useRef, useEffect } from 'react';

interface VoicePlayerProps {
  audioBlob?: Blob;
  audioUrl?: string;
  autoPlay?: boolean;
  onEnded?: () => void;
  paused?: boolean;
}

const VoicePlayer: React.FC<VoicePlayerProps> = ({ audioBlob, audioUrl, autoPlay = false, onEnded, paused = false }) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (autoPlay && audioRef.current && !paused) {
      audioRef.current.play();
    }
    if (paused && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [autoPlay, audioBlob, audioUrl, paused]);

  let src = audioUrl;
  if (!src && audioBlob) {
    src = URL.createObjectURL(audioBlob);
  }

  // Removed imperative handle; use paused prop only

  return (
    <audio ref={audioRef} src={src} controls style={{ display: 'none' }} onEnded={onEnded} />
  );
};

export default VoicePlayer;
