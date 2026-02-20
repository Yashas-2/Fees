import React, { useState, useEffect } from 'react';
import { MessageSquare, CheckCircle, AlertTriangle, BookOpen, TrendingUp, RotateCcw } from 'lucide-react';
import './CommunicationAnalysis.css';

interface GrammarIssue {
  type: 'grammar' | 'spelling' | 'punctuation' | 'style';
  severity: 'low' | 'medium' | 'high';
  message: string;
  suggestion: string;
  position: number;
}

interface CommunicationMetrics {
  grammarScore: number;
  clarityScore: number;
  effectivenessScore: number;
  vocabularyRichness: number;
  sentenceStructure: number;
  coherence: number;
  engagement: number;
  professionalismScore: number;
}

interface AnalysisResult {
  text: string;
  timestamp: number;
  metrics: CommunicationMetrics;
  issues: GrammarIssue[];
  suggestions: string[];
  wordCount: number;
  readabilityLevel: string;
}

const CommunicationAnalysis: React.FC = () => {
  const [analysisHistory, setAnalysisHistory] = useState<AnalysisResult[]>([]);
  const [currentMetrics, setCurrentMetrics] = useState<CommunicationMetrics>({
    grammarScore: 0,
    clarityScore: 0,
    effectivenessScore: 0,
    vocabularyRichness: 0,
    sentenceStructure: 0,
    coherence: 0,
    engagement: 0,
    professionalismScore: 0
  });

  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] = useState<AnalysisResult | null>(null);

  // Sample text analysis function
  const analyzeText = (text: string): AnalysisResult => {
    const words = text.split(/\s+/).filter(word => word.length > 0);
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    
    // Simulate grammar checking
    const issues: GrammarIssue[] = [];
    
    // Check for common grammar issues
    if (text.includes('there is') && words.length > 10) {
      issues.push({
        type: 'style',
        severity: 'low',
        message: 'Consider using more active voice',
        suggestion: 'Replace "there is" with more direct phrasing',
        position: text.indexOf('there is')
      });
    }
    
    if (text.includes('very') || text.includes('really')) {
      issues.push({
        type: 'style',
        severity: 'medium',
        message: 'Avoid weak intensifiers',
        suggestion: 'Use more specific adjectives instead of "very" or "really"',
        position: Math.max(text.indexOf('very'), text.indexOf('really'))
      });
    }
    
    // Calculate metrics based on text analysis
    const grammarScore = Math.max(70, 100 - issues.filter(i => i.type === 'grammar').length * 15);
    const clarityScore = Math.min(95, 60 + (sentences.length > 0 ? words.length / sentences.length : 0) * 2);
    const vocabularyRichness = Math.min(90, 50 + new Set(words.map(w => w.toLowerCase())).size / words.length * 100);
    const effectivenessScore = (grammarScore + clarityScore + vocabularyRichness) / 3;
    
    const metrics: CommunicationMetrics = {
      grammarScore,
      clarityScore,
      effectivenessScore,
      vocabularyRichness,
      sentenceStructure: Math.max(75, 95 - Math.abs(15 - (words.length / Math.max(1, sentences.length))) * 2),
      coherence: Math.min(90, 70 + sentences.length * 2),
      engagement: Math.min(85, 60 + (text.includes('?') ? 10 : 0) + (text.includes('!') ? 5 : 0)),
      professionalismScore: Math.max(60, 100 - (text.match(/[!]{2,}|[?]{2,}|\.\.\./g)?.length || 0) * 10)
    };

    const suggestions = [
      'Consider varying sentence length for better flow',
      'Use more specific vocabulary to enhance clarity',
      'Add transitional phrases to improve coherence',
      'Include examples to support your points'
    ].slice(0, Math.floor(Math.random() * 3) + 2);

    const readabilityLevels = ['Elementary', 'Middle School', 'High School', 'College', 'Graduate'];
    const readabilityLevel = readabilityLevels[Math.min(4, Math.floor(words.length / sentences.length / 3))];

    return {
      text,
      timestamp: Date.now(),
      metrics,
      issues,
      suggestions,
      wordCount: words.length,
      readabilityLevel
    };
  };

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const result = analyzeText(inputText);
      setAnalysisHistory(prev => [result, ...prev.slice(0, 9)]); // Keep last 10 analyses
      setCurrentMetrics(result.metrics);
      setSelectedAnalysis(result);
      setIsAnalyzing(false);
    }, 1000);
  };

  const resetAnalysis = () => {
    setAnalysisHistory([]);
    setCurrentMetrics({
      grammarScore: 0,
      clarityScore: 0,
      effectivenessScore: 0,
      vocabularyRichness: 0,
      sentenceStructure: 0,
      coherence: 0,
      engagement: 0,
      professionalismScore: 0
    });
    setSelectedAnalysis(null);
    setInputText('');
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#22c55e';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      case 'low': return '#22c55e';
      default: return '#64748b';
    }
  };

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="communication-analysis">
      <div className="analysis-header">
        <div className="header-info">
          <MessageSquare className="header-icon" />
          <div>
            <h3>Communication Analysis</h3>
            <p>Grammar checking and communication effectiveness</p>
          </div>
        </div>
        
        <button className="control-btn reset" onClick={resetAnalysis}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      <div className="analysis-content">
        {/* Text Input Section */}
        <div className="input-section">
          <div className="input-header">
            <h4>Analyze Your Communication</h4>
            <p>Enter text to analyze grammar, clarity, and effectiveness</p>
          </div>
          
          <textarea
            className="text-input"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter your text here for analysis... (e.g., meeting summary, email draft, presentation notes)"
            rows={6}
          />
          
          <div className="input-controls">
            <div className="word-count">
              {inputText.split(/\s+/).filter(w => w.length > 0).length} words
            </div>
            <button
              className="analyze-btn"
              onClick={handleAnalyze}
              disabled={!inputText.trim() || isAnalyzing}
            >
              {isAnalyzing ? 'Analyzing...' : 'Analyze Text'}
            </button>
          </div>
        </div>

        {/* Current Metrics Overview */}
        {selectedAnalysis && (
          <div className="metrics-overview">
            <h4>Analysis Results</h4>
            <div className="metrics-grid">
              <div className="metric-card primary">
                <div className="metric-header">
                  <CheckCircle className="metric-icon" />
                  <span>Overall Score</span>
                </div>
                <div 
                  className="metric-value"
                  style={{ color: getScoreColor(currentMetrics.effectivenessScore) }}
                >
                  {currentMetrics.effectivenessScore.toFixed(0)}%
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <BookOpen className="metric-icon" />
                  <span>Grammar</span>
                </div>
                <div 
                  className="metric-value"
                  style={{ color: getScoreColor(currentMetrics.grammarScore) }}
                >
                  {currentMetrics.grammarScore.toFixed(0)}%
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <TrendingUp className="metric-icon" />
                  <span>Clarity</span>
                </div>
                <div 
                  className="metric-value"
                  style={{ color: getScoreColor(currentMetrics.clarityScore) }}
                >
                  {currentMetrics.clarityScore.toFixed(0)}%
                </div>
              </div>

              <div className="metric-card">
                <div className="metric-header">
                  <MessageSquare className="metric-icon" />
                  <span>Engagement</span>
                </div>
                <div 
                  className="metric-value"
                  style={{ color: getScoreColor(currentMetrics.engagement) }}
                >
                  {currentMetrics.engagement.toFixed(0)}%
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Analysis */}
        {selectedAnalysis && (
          <div className="detailed-analysis">
            <div className="analysis-info">
              <h4>Detailed Analysis</h4>
              <div className="analysis-meta">
                <span>Word Count: {selectedAnalysis.wordCount}</span>
                <span>Readability: {selectedAnalysis.readabilityLevel}</span>
                <span>Analyzed: {formatTimestamp(selectedAnalysis.timestamp)}</span>
              </div>
            </div>

            {/* Detailed Metrics */}
            <div className="detailed-metrics">
              <h5>Communication Metrics</h5>
              <div className="metrics-list">
                <div className="metric-item">
                  <span className="metric-label">Vocabulary Richness</span>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill"
                      style={{ 
                        width: `${currentMetrics.vocabularyRichness}%`,
                        backgroundColor: getScoreColor(currentMetrics.vocabularyRichness)
                      }}
                    />
                  </div>
                  <span className="metric-number">{currentMetrics.vocabularyRichness.toFixed(0)}%</span>
                </div>

                <div className="metric-item">
                  <span className="metric-label">Sentence Structure</span>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill"
                      style={{ 
                        width: `${currentMetrics.sentenceStructure}%`,
                        backgroundColor: getScoreColor(currentMetrics.sentenceStructure)
                      }}
                    />
                  </div>
                  <span className="metric-number">{currentMetrics.sentenceStructure.toFixed(0)}%</span>
                </div>

                <div className="metric-item">
                  <span className="metric-label">Coherence</span>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill"
                      style={{ 
                        width: `${currentMetrics.coherence}%`,
                        backgroundColor: getScoreColor(currentMetrics.coherence)
                      }}
                    />
                  </div>
                  <span className="metric-number">{currentMetrics.coherence.toFixed(0)}%</span>
                </div>

                <div className="metric-item">
                  <span className="metric-label">Professionalism</span>
                  <div className="metric-bar">
                    <div 
                      className="metric-fill"
                      style={{ 
                        width: `${currentMetrics.professionalismScore}%`,
                        backgroundColor: getScoreColor(currentMetrics.professionalismScore)
                      }}
                    />
                  </div>
                  <span className="metric-number">{currentMetrics.professionalismScore.toFixed(0)}%</span>
                </div>
              </div>
            </div>

            {/* Issues and Suggestions */}
            {selectedAnalysis.issues.length > 0 && (
              <div className="issues-section">
                <h5>Issues Found</h5>
                <div className="issues-list">
                  {selectedAnalysis.issues.map((issue, index) => (
                    <div key={index} className="issue-item">
                      <div className="issue-header">
                        <AlertTriangle 
                          size={16} 
                          style={{ color: getSeverityColor(issue.severity) }}
                        />
                        <span className="issue-type">{issue.type.charAt(0).toUpperCase() + issue.type.slice(1)}</span>
                        <span 
                          className="issue-severity"
                          style={{ color: getSeverityColor(issue.severity) }}
                        >
                          {issue.severity}
                        </span>
                      </div>
                      <p className="issue-message">{issue.message}</p>
                      <p className="issue-suggestion">💡 {issue.suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Improvement Suggestions */}
            <div className="suggestions-section">
              <h5>Improvement Suggestions</h5>
              <div className="suggestions-list">
                {selectedAnalysis.suggestions.map((suggestion, index) => (
                  <div key={index} className="suggestion-item">
                    <CheckCircle size={16} className="suggestion-icon" />
                    <span>{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Analysis History */}
        {analysisHistory.length > 0 && (
          <div className="history-section">
            <h4>Recent Analyses</h4>
            <div className="history-list">
              {analysisHistory.map((analysis, index) => (
                <div
                  key={index}
                  className={`history-item ${selectedAnalysis === analysis ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedAnalysis(analysis);
                    setCurrentMetrics(analysis.metrics);
                  }}
                >
                  <div className="history-header">
                    <span className="history-time">{formatTimestamp(analysis.timestamp)}</span>
                    <span className="history-score" style={{ color: getScoreColor(analysis.metrics.effectivenessScore) }}>
                      {analysis.metrics.effectivenessScore.toFixed(0)}%
                    </span>
                  </div>
                  <div className="history-preview">
                    {analysis.text.slice(0, 100)}{analysis.text.length > 100 ? '...' : ''}
                  </div>
                  <div className="history-meta">
                    <span>{analysis.wordCount} words</span>
                    <span>{analysis.issues.length} issues</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Getting Started */}
        {!selectedAnalysis && analysisHistory.length === 0 && (
          <div className="getting-started">
            <div className="welcome-card">
              <MessageSquare size={48} className="welcome-icon" />
              <h4>Welcome to Communication Analysis</h4>
              <p>Start by entering some text above to analyze your communication effectiveness, grammar, and clarity.</p>
              
              <div className="sample-texts">
                <h5>Try these sample texts:</h5>
                <button
                  className="sample-btn"
                  onClick={() => setInputText("I am very excited to share our quarterly results with you. There is significant improvement in our sales figures, and really good feedback from customers. We should continue this trend.")}
                >
                  Business Update Sample
                </button>
                <button
                  className="sample-btn"
                  onClick={() => setInputText("The meeting was productive. We discussed the project timeline, assigned tasks to team members, and set deadlines. Everyone agreed on the next steps and committed to their responsibilities.")}
                >
                  Meeting Summary Sample
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunicationAnalysis;