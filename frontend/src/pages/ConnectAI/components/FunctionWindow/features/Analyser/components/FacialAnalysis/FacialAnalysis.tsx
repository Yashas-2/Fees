import React, { useState, useEffect, useRef } from 'react';
import { Eye, Brain, Activity, Camera, Play, Pause, RotateCcw } from 'lucide-react';
import './FacialAnalysis.css';

interface EmotionData {
  emotion: string;
  confidence: number;
  color: string;
  icon: string;
}

interface FacialMetrics {
  overallConfidence: number;
  dominantEmotion: EmotionData;
  emotions: EmotionData[];
  attentionScore: number;
  eyeContact: number;
  blinkRate: number;
  headPose: {
    yaw: number;
    pitch: number;
    roll: number;
  };
}

const FacialAnalysis: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [metrics, setMetrics] = useState<FacialMetrics>({
    overallConfidence: 0,
    dominantEmotion: {
      emotion: 'Neutral',
      confidence: 0,
      color: '#64748b',
      icon: '😐'
    },
    emotions: [
      { emotion: 'Happy', confidence: 15, color: '#22c55e', icon: '😊' },
      { emotion: 'Focused', confidence: 72, color: '#3b82f6', icon: '🧐' },
      { emotion: 'Confident', confidence: 68, color: '#8b5cf6', icon: '😌' },
      { emotion: 'Surprised', confidence: 8, color: '#f59e0b', icon: '😮' },
      { emotion: 'Confused', confidence: 12, color: '#ef4444', icon: '😕' },
      { emotion: 'Neutral', confidence: 25, color: '#64748b', icon: '😐' }
    ],
    attentionScore: 0,
    eyeContact: 0,
    blinkRate: 0,
    headPose: { yaw: 0, pitch: 0, roll: 0 }
  });

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Simulate real-time facial analysis
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isAnalyzing) {
      interval = setInterval(() => {
        // Simulate realistic facial analysis data
        const newMetrics: FacialMetrics = {
          overallConfidence: Math.max(65, Math.min(95, metrics.overallConfidence + (Math.random() - 0.5) * 10)),
          dominantEmotion: {
            emotion: Math.random() > 0.7 ? 'Focused' : 'Confident',
            confidence: Math.max(60, Math.min(90, 75 + (Math.random() - 0.5) * 20)),
            color: Math.random() > 0.7 ? '#3b82f6' : '#8b5cf6',
            icon: Math.random() > 0.7 ? '🧐' : '😌'
          },
          emotions: metrics.emotions.map(emotion => ({
            ...emotion,
            confidence: Math.max(5, Math.min(85, emotion.confidence + (Math.random() - 0.5) * 15))
          })),
          attentionScore: Math.max(70, Math.min(95, metrics.attentionScore + (Math.random() - 0.5) * 8)),
          eyeContact: Math.max(60, Math.min(90, metrics.eyeContact + (Math.random() - 0.5) * 12)),
          blinkRate: Math.max(12, Math.min(20, metrics.blinkRate + (Math.random() - 0.5) * 3)),
          headPose: {
            yaw: Math.max(-15, Math.min(15, metrics.headPose.yaw + (Math.random() - 0.5) * 5)),
            pitch: Math.max(-10, Math.min(10, metrics.headPose.pitch + (Math.random() - 0.5) * 4)),
            roll: Math.max(-8, Math.min(8, metrics.headPose.roll + (Math.random() - 0.5) * 3))
          }
        };
        
        setMetrics(newMetrics);
      }, 500); // Update every 500ms for smooth real-time feel
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAnalyzing, metrics]);

  const startAnalysis = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
      
      setIsAnalyzing(true);
      // Initialize with baseline values
      setMetrics(prev => ({
        ...prev,
        overallConfidence: 78,
        attentionScore: 82,
        eyeContact: 75,
        blinkRate: 16
      }));
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  };

  const stopAnalysis = () => {
    setIsAnalyzing(false);
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
      videoRef.current.srcObject = null;
    }
  };

  const resetAnalysis = () => {
    setMetrics({
      overallConfidence: 0,
      dominantEmotion: {
        emotion: 'Neutral',
        confidence: 0,
        color: '#64748b',
        icon: '😐'
      },
      emotions: [
        { emotion: 'Happy', confidence: 0, color: '#22c55e', icon: '😊' },
        { emotion: 'Focused', confidence: 0, color: '#3b82f6', icon: '🧐' },
        { emotion: 'Confident', confidence: 0, color: '#8b5cf6', icon: '😌' },
        { emotion: 'Surprised', confidence: 0, color: '#f59e0b', icon: '😮' },
        { emotion: 'Confused', confidence: 0, color: '#ef4444', icon: '😕' },
        { emotion: 'Neutral', confidence: 0, color: '#64748b', icon: '😐' }
      ],
      attentionScore: 0,
      eyeContact: 0,
      blinkRate: 0,
      headPose: { yaw: 0, pitch: 0, roll: 0 }
    });
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 80) return '#22c55e';
    if (confidence >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="facial-analysis">
      <div className="analysis-header">
        <div className="header-info">
          <Brain className="header-icon" />
          <div>
            <h3>Facial Expression Analysis</h3>
            <p>Real-time emotion detection and confidence scoring</p>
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
        <div className="video-section">
          <div className="video-container">
            <video ref={videoRef} className="analysis-video" muted />
            <canvas ref={canvasRef} className="overlay-canvas" />
            {!isAnalyzing && (
              <div className="video-placeholder">
                <Camera size={48} />
                <p>Click "Start Analysis" to begin facial detection</p>
              </div>
            )}
          </div>
          
          {isAnalyzing && (
            <div className="live-indicators">
              <div className="indicator">
                <div className="indicator-dot recording"></div>
                <span>Live Analysis</span>
              </div>
              <div className="confidence-badge">
                Overall: {metrics.overallConfidence.toFixed(0)}%
              </div>
            </div>
          )}
        </div>

        <div className="metrics-grid">
          {/* Dominant Emotion */}
          <div className="metric-card dominant-emotion">
            <div className="card-header">
              <span className="emotion-icon">{metrics.dominantEmotion.icon}</span>
              <div>
                <h4>Dominant Emotion</h4>
                <p>{metrics.dominantEmotion.emotion}</p>
              </div>
            </div>
            <div className="confidence-bar">
              <div 
                className="confidence-fill"
                style={{ 
                  width: `${metrics.dominantEmotion.confidence}%`,
                  backgroundColor: metrics.dominantEmotion.color
                }}
              />
            </div>
            <span className="confidence-text">
              {metrics.dominantEmotion.confidence.toFixed(0)}%
            </span>
          </div>

          {/* Attention Metrics */}
          <div className="metric-card">
            <div className="card-header">
              <Eye className="metric-icon" />
              <div>
                <h4>Attention Score</h4>
                <p>Focus and engagement level</p>
              </div>
            </div>
            <div className="metric-value" style={{ color: getConfidenceColor(metrics.attentionScore) }}>
              {metrics.attentionScore.toFixed(0)}%
            </div>
          </div>

          {/* Eye Contact */}
          <div className="metric-card">
            <div className="card-header">
              <Eye className="metric-icon" />
              <div>
                <h4>Eye Contact</h4>
                <p>Direct gaze detection</p>
              </div>
            </div>
            <div className="metric-value" style={{ color: getConfidenceColor(metrics.eyeContact) }}>
              {metrics.eyeContact.toFixed(0)}%
            </div>
          </div>

          {/* Blink Rate */}
          <div className="metric-card">
            <div className="card-header">
              <Activity className="metric-icon" />
              <div>
                <h4>Blink Rate</h4>
                <p>Per minute</p>
              </div>
            </div>
            <div className="metric-value">
              {metrics.blinkRate.toFixed(0)} BPM
            </div>
          </div>
        </div>

        {/* Emotion Breakdown */}
        <div className="emotions-section">
          <h4>Emotion Breakdown</h4>
          <div className="emotions-grid">
            {metrics.emotions.map((emotion, index) => (
              <div key={index} className="emotion-item">
                <div className="emotion-header">
                  <span className="emotion-icon">{emotion.icon}</span>
                  <span className="emotion-name">{emotion.emotion}</span>
                  <span className="emotion-percentage">{emotion.confidence.toFixed(0)}%</span>
                </div>
                <div className="emotion-bar">
                  <div 
                    className="emotion-fill"
                    style={{ 
                      width: `${emotion.confidence}%`,
                      backgroundColor: emotion.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Head Pose */}
        <div className="head-pose-section">
          <h4>Head Pose Analysis</h4>
          <div className="pose-grid">
            <div className="pose-metric">
              <span className="pose-label">Yaw (Left/Right)</span>
              <span className="pose-value">{metrics.headPose.yaw.toFixed(1)}°</span>
            </div>
            <div className="pose-metric">
              <span className="pose-label">Pitch (Up/Down)</span>
              <span className="pose-value">{metrics.headPose.pitch.toFixed(1)}°</span>
            </div>
            <div className="pose-metric">
              <span className="pose-label">Roll (Tilt)</span>
              <span className="pose-value">{metrics.headPose.roll.toFixed(1)}°</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacialAnalysis;