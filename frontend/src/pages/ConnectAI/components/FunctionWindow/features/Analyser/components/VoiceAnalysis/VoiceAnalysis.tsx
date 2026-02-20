import React, { useState, useEffect, useRef } from 'react';
import { Mic, Volume2, TrendingUp, Activity, Play, Pause, RotateCcw, MicOff } from 'lucide-react';
import './VoiceAnalysis.css';

interface VoiceMetrics {
  speechClarity: number;
  toneConfidence: number;
  volumeLevel: number;
  pitchVariation: number;
  speakingRate: number; // words per minute
  pauseFrequency: number;
  voiceStability: number;
  emotionalTone: {
    primary: string;
    confidence: number;
    color: string;
  };
  energyLevel: number;
  articulation: number;
}

interface AudioVisualization {
  frequencies: number[];
  waveform: number[];
  volume: number;
}

const VoiceAnalysis: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState<VoiceMetrics>({
    speechClarity: 0,
    toneConfidence: 0,
    volumeLevel: 0,
    pitchVariation: 0,
    speakingRate: 0,
    pauseFrequency: 0,
    voiceStability: 0,
    emotionalTone: {
      primary: 'Neutral',
      confidence: 0,
      color: '#64748b'
    },
    energyLevel: 0,
    articulation: 0
  });

  const [audioVisualization, setAudioVisualization] = useState<AudioVisualization>({
    frequencies: new Array(32).fill(0),
    waveform: new Array(128).fill(0),
    volume: 0
  });

  const [recentHistory, setRecentHistory] = useState<Array<{
    timestamp: number;
    clarity: number;
    confidence: number;
    volume: number;
  }>>([]);

  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const microphoneRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Simulate realistic voice analysis
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isAnalyzing) {
      interval = setInterval(() => {
        const tones = ['Confident', 'Energetic', 'Calm', 'Professional', 'Enthusiastic'];
        const toneColors = ['#8b5cf6', '#f59e0b', '#22c55e', '#3b82f6', '#ef4444'];
        const randomTone = Math.floor(Math.random() * tones.length);
        
        const newMetrics: VoiceMetrics = {
          speechClarity: Math.max(70, Math.min(95, metrics.speechClarity + (Math.random() - 0.5) * 8)),
          toneConfidence: Math.max(65, Math.min(90, metrics.toneConfidence + (Math.random() - 0.5) * 10)),
          volumeLevel: Math.max(30, Math.min(80, metrics.volumeLevel + (Math.random() - 0.5) * 15)),
          pitchVariation: Math.max(15, Math.min(85, metrics.pitchVariation + (Math.random() - 0.5) * 12)),
          speakingRate: Math.max(120, Math.min(180, metrics.speakingRate + (Math.random() - 0.5) * 20)),
          pauseFrequency: Math.max(5, Math.min(25, metrics.pauseFrequency + (Math.random() - 0.5) * 5)),
          voiceStability: Math.max(75, Math.min(95, metrics.voiceStability + (Math.random() - 0.5) * 6)),
          emotionalTone: {
            primary: tones[randomTone],
            confidence: Math.max(60, Math.min(90, 75 + (Math.random() - 0.5) * 20)),
            color: toneColors[randomTone]
          },
          energyLevel: Math.max(40, Math.min(85, metrics.energyLevel + (Math.random() - 0.5) * 12)),
          articulation: Math.max(80, Math.min(95, metrics.articulation + (Math.random() - 0.5) * 6))
        };
        
        setMetrics(newMetrics);
        
        // Update history
        setRecentHistory(prev => {
          const newEntry = {
            timestamp: Date.now(),
            clarity: newMetrics.speechClarity,
            confidence: newMetrics.toneConfidence,
            volume: newMetrics.volumeLevel
          };
          return [...prev.slice(-19), newEntry]; // Keep last 20 entries
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAnalyzing, metrics]);

  // Audio visualization
  const updateAudioVisualization = () => {
    if (analyserRef.current) {
      const frequencyData = new Uint8Array(analyserRef.current.frequencyBinCount);
      const waveformData = new Uint8Array(analyserRef.current.fftSize);
      
      analyserRef.current.getByteFrequencyData(frequencyData);
      analyserRef.current.getByteTimeDomainData(waveformData);
      
      // Process frequency data for visualization
      const frequencies = [];
      const step = Math.floor(frequencyData.length / 32);
      for (let i = 0; i < 32; i++) {
        frequencies.push(frequencyData[i * step] / 255);
      }
      
      // Process waveform data
      const waveform = [];
      const waveStep = Math.floor(waveformData.length / 128);
      for (let i = 0; i < 128; i++) {
        waveform.push((waveformData[i * waveStep] - 128) / 128);
      }
      
      // Calculate volume
      const volume = frequencies.reduce((sum, freq) => sum + freq, 0) / frequencies.length;
      
      setAudioVisualization({ frequencies, waveform, volume });
    }
    
    if (isAnalyzing) {
      animationFrameRef.current = requestAnimationFrame(updateAudioVisualization);
    }
  };

  const startAnalysis = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      // Set up audio context and analyser
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      microphoneRef.current = audioContextRef.current.createMediaStreamSource(stream);
      
      analyserRef.current.fftSize = 2048;
      microphoneRef.current.connect(analyserRef.current);
      
      setIsAnalyzing(true);
      
      // Initialize with baseline values
      setMetrics(prev => ({
        ...prev,
        speechClarity: 85,
        toneConfidence: 78,
        volumeLevel: 50,
        voiceStability: 82,
        speakingRate: 150,
        energyLevel: 65,
        articulation: 88
      }));
      
      updateAudioVisualization();
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopAnalysis = () => {
    setIsAnalyzing(false);
    
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
    }
    
    if (audioContextRef.current) {
      audioContextRef.current.close();
    }
    
    streamRef.current = null;
    audioContextRef.current = null;
    analyserRef.current = null;
    microphoneRef.current = null;
  };

  const resetAnalysis = () => {
    setMetrics({
      speechClarity: 0,
      toneConfidence: 0,
      volumeLevel: 0,
      pitchVariation: 0,
      speakingRate: 0,
      pauseFrequency: 0,
      voiceStability: 0,
      emotionalTone: {
        primary: 'Neutral',
        confidence: 0,
        color: '#64748b'
      },
      energyLevel: 0,
      articulation: 0
    });
    setRecentHistory([]);
    setAudioVisualization({
      frequencies: new Array(32).fill(0),
      waveform: new Array(128).fill(0),
      volume: 0
    });
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="voice-analysis">
      <div className="analysis-header">
        <div className="header-info">
          <Mic className="header-icon" />
          <div>
            <h3>Voice Analysis</h3>
            <p>Real-time speech confidence and tone analysis</p>
          </div>
        </div>
        
        <div className="analysis-controls">
          {!isAnalyzing ? (
            <button className="control-btn start" onClick={startAnalysis}>
              <Play size={16} />
              Start Analysis
            </button>
          ) : (
            <button className="control-btn stop" onClick={stopAnalysis}>
              <Pause size={16} />
              Stop Analysis
            </button>
          )}
          <button className="control-btn reset" onClick={resetAnalysis}>
            <RotateCcw size={16} />
            Reset
          </button>
        </div>
      </div>

      <div className="analysis-content">
        {/* Audio Visualization */}
        <div className="visualization-section">
          <div className="audio-visualizer">
            <div className="frequency-bars">
              {audioVisualization.frequencies.map((freq, index) => (
                <div
                  key={index}
                  className="frequency-bar"
                  style={{
                    height: `${Math.max(2, freq * 100)}%`,
                    backgroundColor: `hsl(${240 + freq * 120}, 70%, 60%)`
                  }}
                />
              ))}
            </div>
            
            {!isAnalyzing && (
              <div className="visualizer-placeholder">
                <MicOff size={48} />
                <p>Click "Start Analysis" to begin voice detection</p>
              </div>
            )}
          </div>
          
          {isAnalyzing && (
            <div className="live-indicators">
              <div className="indicator">
                <div className="indicator-dot recording"></div>
                <span>Live Voice Analysis</span>
              </div>
              <div className="volume-meter">
                <Volume2 size={16} />
                <div className="volume-bar">
                  <div 
                    className="volume-fill"
                    style={{ width: `${audioVisualization.volume * 100}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Key Metrics */}
        <div className="metrics-grid">
          <div className="metric-card primary">
            <div className="card-header">
              <Volume2 className="metric-icon" />
              <div>
                <h4>Speech Clarity</h4>
                <p>Overall voice clarity</p>
              </div>
            </div>
            <div className="metric-value" style={{ color: getScoreColor(metrics.speechClarity) }}>
              {metrics.speechClarity.toFixed(0)}%
            </div>
          </div>

          <div className="metric-card primary">
            <div className="card-header">
              <TrendingUp className="metric-icon" />
              <div>
                <h4>Tone Confidence</h4>
                <p>Voice authority level</p>
              </div>
            </div>
            <div className="metric-value" style={{ color: getScoreColor(metrics.toneConfidence) }}>
              {metrics.toneConfidence.toFixed(0)}%
            </div>
          </div>

          <div className="metric-card">
            <div className="card-header">
              <Activity className="metric-icon" />
              <div>
                <h4>Speaking Rate</h4>
                <p>Words per minute</p>
              </div>
            </div>
            <div className="metric-value">
              {metrics.speakingRate.toFixed(0)} WPM
            </div>
          </div>

          <div className="metric-card">
            <div className="card-header">
              <Activity className="metric-icon" />
              <div>
                <h4>Voice Stability</h4>
                <p>Consistency score</p>
              </div>
            </div>
            <div className="metric-value" style={{ color: getScoreColor(metrics.voiceStability) }}>
              {metrics.voiceStability.toFixed(0)}%
            </div>
          </div>
        </div>

        {/* Emotional Tone */}
        <div className="tone-analysis">
          <h4>Emotional Tone Analysis</h4>
          <div className="tone-card">
            <div className="tone-header">
              <div className="tone-indicator" style={{ backgroundColor: metrics.emotionalTone.color }} />
              <div>
                <h5>{metrics.emotionalTone.primary}</h5>
                <p>Primary emotional tone detected</p>
              </div>
              <div className="tone-confidence">
                {metrics.emotionalTone.confidence.toFixed(0)}%
              </div>
            </div>
            <div className="tone-bar">
              <div 
                className="tone-fill"
                style={{ 
                  width: `${metrics.emotionalTone.confidence}%`,
                  backgroundColor: metrics.emotionalTone.color
                }}
              />
            </div>
          </div>
        </div>

        {/* Detailed Metrics */}
        <div className="detailed-metrics">
          <h4>Detailed Voice Metrics</h4>
          <div className="metrics-list">
            <div className="metric-item">
              <span className="metric-label">Volume Level</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill"
                  style={{ 
                    width: `${metrics.volumeLevel}%`,
                    backgroundColor: getScoreColor(metrics.volumeLevel)
                  }}
                />
              </div>
              <span className="metric-number">{metrics.volumeLevel.toFixed(0)}%</span>
            </div>

            <div className="metric-item">
              <span className="metric-label">Pitch Variation</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill"
                  style={{ 
                    width: `${metrics.pitchVariation}%`,
                    backgroundColor: getScoreColor(metrics.pitchVariation)
                  }}
                />
              </div>
              <span className="metric-number">{metrics.pitchVariation.toFixed(0)}%</span>
            </div>

            <div className="metric-item">
              <span className="metric-label">Energy Level</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill"
                  style={{ 
                    width: `${metrics.energyLevel}%`,
                    backgroundColor: getScoreColor(metrics.energyLevel)
                  }}
                />
              </div>
              <span className="metric-number">{metrics.energyLevel.toFixed(0)}%</span>
            </div>

            <div className="metric-item">
              <span className="metric-label">Articulation</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill"
                  style={{ 
                    width: `${metrics.articulation}%`,
                    backgroundColor: getScoreColor(metrics.articulation)
                  }}
                />
              </div>
              <span className="metric-number">{metrics.articulation.toFixed(0)}%</span>
            </div>

            <div className="metric-item">
              <span className="metric-label">Pause Frequency</span>
              <div className="metric-bar">
                <div 
                  className="metric-fill"
                  style={{ 
                    width: `${(100 - metrics.pauseFrequency * 4)}%`,
                    backgroundColor: getScoreColor(100 - metrics.pauseFrequency * 4)
                  }}
                />
              </div>
              <span className="metric-number">{metrics.pauseFrequency.toFixed(1)}/min</span>
            </div>
          </div>
        </div>

        {/* Historical Trend */}
        {recentHistory.length > 0 && (
          <div className="history-section">
            <h4>Recent Performance Trend</h4>
            <div className="trend-chart">
              <div className="chart-container">
                {recentHistory.map((entry, index) => (
                  <div
                    key={index}
                    className="trend-bar"
                    style={{
                      height: `${entry.clarity}%`,
                      backgroundColor: getScoreColor(entry.clarity),
                      opacity: 0.7 + (index / recentHistory.length) * 0.3
                    }}
                  />
                ))}
              </div>
              <div className="chart-labels">
                <span>Oldest</span>
                <span>Speech Clarity Trend</span>
                <span>Latest</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VoiceAnalysis;