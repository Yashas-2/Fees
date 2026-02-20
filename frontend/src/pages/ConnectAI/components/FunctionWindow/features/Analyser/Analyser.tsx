import React, { useState } from 'react';
import { Brain, Mic, MessageSquare, BarChart3 } from 'lucide-react';
import FacialAnalysis from './components/FacialAnalysis/FacialAnalysis';
import VoiceAnalysis from './components/VoiceAnalysis/VoiceAnalysis';
import CommunicationAnalysis from './components/CommunicationAnalysis/CommunicationAnalysis';
import './Analyser.css';

type AnalysisType = 'facial' | 'voice' | 'communication' | 'overview';

interface AnalyserProps {
  className?: string;
}

const Analyser: React.FC<AnalyserProps> = ({ className }) => {
  const [activeAnalysis, setActiveAnalysis] = useState<AnalysisType>('overview');

  const analysisTypes = [
    {
      key: 'overview' as AnalysisType,
      label: 'Overview',
      icon: BarChart3,
      description: 'Combined analysis dashboard'
    },
    {
      key: 'facial' as AnalysisType,
      label: 'Facial Expression',
      icon: Brain,
      description: 'Emotion detection and confidence scoring'
    },
    {
      key: 'voice' as AnalysisType,
      label: 'Voice Analysis',
      icon: Mic,
      description: 'Speech confidence and tone analysis'
    },
    {
      key: 'communication' as AnalysisType,
      label: 'Communication',
      icon: MessageSquare,
      description: 'Grammar and communication effectiveness'
    }
  ];

  const renderActiveAnalysis = () => {
    switch (activeAnalysis) {
      case 'facial':
        return <FacialAnalysis />;
      case 'voice':
        return <VoiceAnalysis />;
      case 'communication':
        return <CommunicationAnalysis />;
      case 'overview':
      default:
        return (
          <div className="overview-dashboard">
            <div className="dashboard-grid">
              <div className="analysis-card">
                <div className="card-header">
                  <Brain className="card-icon" />
                  <h3>Facial Expression</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Current Emotion</span>
                    <span className="metric-value">Focused</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Confidence</span>
                    <span className="metric-value">87%</span>
                  </div>
                </div>
              </div>

              <div className="analysis-card">
                <div className="card-header">
                  <Mic className="card-icon" />
                  <h3>Voice Analysis</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Speech Clarity</span>
                    <span className="metric-value">92%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Tone Confidence</span>
                    <span className="metric-value">85%</span>
                  </div>
                </div>
              </div>

              <div className="analysis-card">
                <div className="card-header">
                  <MessageSquare className="card-icon" />
                  <h3>Communication</h3>
                </div>
                <div className="card-content">
                  <div className="metric">
                    <span className="metric-label">Grammar Score</span>
                    <span className="metric-value">95%</span>
                  </div>
                  <div className="metric">
                    <span className="metric-label">Effectiveness</span>
                    <span className="metric-value">88%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`analyser-container ${className || ''}`}>
      <div className="analyser-header">
        <h2>AI Analysis Dashboard</h2>
        <p>Real-time analysis of facial expressions, voice, and communication</p>
      </div>

      <div className="analysis-tabs">
        {analysisTypes.map((analysis) => {
          const IconComponent = analysis.icon;
          return (
            <button
              key={analysis.key}
              className={`analysis-tab ${activeAnalysis === analysis.key ? 'active' : ''}`}
              onClick={() => setActiveAnalysis(analysis.key)}
              title={analysis.description}
            >
              <IconComponent size={18} />
              <span>{analysis.label}</span>
            </button>
          );
        })}
      </div>

      <div className="analysis-content">
        {renderActiveAnalysis()}
      </div>
    </div>
  );
};

export default Analyser;