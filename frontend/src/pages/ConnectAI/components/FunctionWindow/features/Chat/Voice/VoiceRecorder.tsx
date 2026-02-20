// VoiceRecorder.tsx
// Component to record user's voice, return audio blob, and reset after recording.
import React, { useRef, useState } from 'react';

interface VoiceRecorderProps {
  onRecordingComplete: (audioBlob: Blob) => void;
  autoStart?: boolean;
  micMuted?: boolean;
}

const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onRecordingComplete, autoStart = false, micMuted = false }) => {
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [isRecording, setIsRecording] = useState(autoStart);
  const [error, setError] = useState<string | null>(null);

  const startRecording = async () => {
    setError(null);
    if (micMuted) {
      setError('Microphone is muted. Cannot record.');
      setIsRecording(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      const chunks: BlobPart[] = [];
      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        onRecordingComplete(blob);
        stream.getTracks().forEach(track => track.stop());
        setIsRecording(false);
      };
      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      setError('Microphone access denied or not available.');
      setIsRecording(false);
    }
  };
  // Stop/discard recording if micMuted becomes true during recording
  React.useEffect(() => {
    if (micMuted && isRecording) {
      stopRecording();
      setError('Microphone was muted. Recording stopped.');
    }
  }, [micMuted, isRecording]);

  const stopRecording = () => {
    mediaRecorderRef.current?.stop();
  };

  return (
    <div style={{ display: 'inline-block' }}>
      {isRecording ? (
        <button onClick={stopRecording} style={{ color: 'red' }}>Stop</button>
      ) : (
        <button onClick={startRecording}>Record</button>
      )}
      {error && <span style={{ color: 'red', marginLeft: 8 }}>{error}</span>}
    </div>
  );
};

export default VoiceRecorder;
