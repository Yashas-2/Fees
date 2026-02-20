import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Users, 
  BookOpen, 
  Award, 
  TrendingUp, 
  MapPin, 
  DollarSign,
  Star,
  Zap,
  ExternalLink,
  Download,
  Share2,
  Heart,
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';
import { examDummyData, ExamCardData } from './data/examData';
import './styles/ExamDetailPage.css';

const ExamDetailPage: React.FC = () => {
  const { examSlug } = useParams<{ examSlug: string }>();
  const navigate = useNavigate();
  const [exam, setExam] = useState<ExamCardData | null>(null);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (examSlug) {
      const foundExam = examDummyData.find(e => e.slug === examSlug);
      setExam(foundExam || null);
    }
  }, [examSlug]);

  if (!exam) {
    return (
      <div className="exam-detail-not-found">
        <div className="container mx-auto px-4 text-center py-20">
          <h1 className="text-3xl font-bold mb-4">Exam Not Found</h1>
          <p className="text-gray-600 mb-8">The exam you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate('/exam')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Exams
          </button>
        </div>
      </div>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'green';
      case 'Medium': return 'yellow';
      case 'Hard': return 'red';
      default: return 'gray';
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Info size={16} /> },
    { id: 'eligibility', label: 'Eligibility', icon: <CheckCircle size={16} /> },
    { id: 'dates', label: 'Important Dates', icon: <Calendar size={16} /> },
    { id: 'pattern', label: 'Exam Pattern', icon: <BookOpen size={16} /> },
    { id: 'syllabus', label: 'Syllabus', icon: <Award size={16} /> },
    { id: 'preparation', label: 'Preparation Tips', icon: <Zap size={16} /> }
  ];

  return (
    <div className="exam-detail-page">
      {/* Header Navigation */}
      <div className="exam-detail-header">
        <div className="container mx-auto px-4 py-4">
          <button 
            onClick={() => navigate('/exam')}
            className="back-button"
          >
            <ArrowLeft size={20} />
            Back to All Exams
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <div className="exam-hero">
        <div className="container mx-auto px-4 py-8">
          <div className="exam-hero-content">
            <div className="exam-hero-info">
              <div className="exam-badges">
                {exam.isPopular && (
                  <span className="badge popular-badge">
                    <Star size={12} />
                    Popular
                  </span>
                )}
                {exam.isTrending && (
                  <span className="badge trending-badge">
                    <TrendingUp size={12} />
                    Trending
                  </span>
                )}
              </div>
              
              <h1 className="exam-hero-title">{exam.name}</h1>
              <p className="exam-hero-subtitle">
                {exam.conductingBody} ({exam.conductingBodyAcronym})
              </p>
              
              <div className="exam-quick-stats">
                <div className="quick-stat">
                  <BookOpen size={16} />
                  <span>{exam.category}</span>
                </div>
                <div className="quick-stat">
                  <Clock size={16} />
                  <span>{exam.duration}</span>
                </div>
                <div className="quick-stat">
                  <Users size={16} />
                  <span>{exam.jobOpportunities.toLocaleString()} opportunities</span>
                </div>
                <div className="quick-stat">
                  <span className={`difficulty-badge ${getDifficultyColor(exam.difficultyLevel)}`}>
                    {exam.difficultyLevel}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="exam-hero-actions">
              <button 
                onClick={() => setIsBookmarked(!isBookmarked)}
                className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
              >
                <Heart size={20} fill={isBookmarked ? '#ef4444' : 'none'} />
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
              
              <button className="share-btn">
                <Share2 size={20} />
                Share
              </button>
              
              <button className="download-btn">
                <Download size={20} />
                Download Info
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="exam-tabs">
        <div className="container mx-auto px-4">
          <div className="tabs-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="exam-content">
        <div className="container mx-auto px-4 py-8">
          <div className="content-grid">
            <div className="main-content">
              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="tab-content">
                  <h2 className="tab-title">Exam Overview</h2>
                  
                  <div className="overview-grid">
                    <div className="overview-card">
                      <h3>Key Highlights</h3>
                      <ul className="highlights-list">
                        {exam.keyHighlights.map((highlight, index) => (
                          <li key={index}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="overview-card">
                      <h3>Exam Statistics</h3>
                      <div className="stat-grid">
                        <div className="stat-item">
                          <span className="stat-label">Total Papers</span>
                          <span className="stat-value">{exam.totalPapers}</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Total Marks</span>
                          <span className="stat-value">{exam.totalMarks}</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Exam Mode</span>
                          <span className="stat-value">{exam.mode}</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Negative Marking</span>
                          <span className="stat-value">{exam.negativeMarking ? 'Yes' : 'No'}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="overview-card">
                      <h3>Career Prospects</h3>
                      <div className="career-info">
                        <div className="career-item">
                          <Award size={16} />
                          <span>Average Salary: {exam.averageSalary}</span>
                        </div>
                        <div className="career-item">
                          <Users size={16} />
                          <span>Job Opportunities: {exam.jobOpportunities.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Eligibility Tab */}
              {activeTab === 'eligibility' && (
                <div className="tab-content">
                  <h2 className="tab-title">Eligibility Criteria</h2>
                  
                  <div className="eligibility-content">
                    <div className="eligibility-card">
                      <h3>Educational Qualification</h3>
                      <p>{exam.eligibility}</p>
                    </div>
                    
                    <div className="eligibility-card">
                      <h3>Application Fee</h3>
                      <div className="fee-structure">
                        <div className="fee-item">
                          <span>General Category</span>
                          <span>₹{exam.applicationFee.general}</span>
                        </div>
                        <div className="fee-item">
                          <span>OBC Category</span>
                          <span>₹{exam.applicationFee.obc}</span>
                        </div>
                        <div className="fee-item">
                          <span>SC/ST Category</span>
                          <span>₹{exam.applicationFee.scst}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="eligibility-card">
                      <h3>Available Languages</h3>
                      <div className="languages">
                        {exam.language.map((lang, index) => (
                          <span key={index} className="language-tag">{lang}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Important Dates Tab */}
              {activeTab === 'dates' && (
                <div className="tab-content">
                  <h2 className="tab-title">Important Dates</h2>
                  
                  {exam.upcomingDates ? (
                    <div className="dates-content">
                      <div className="dates-timeline">
                        <div className="timeline-item">
                          <div className="timeline-marker application-start"></div>
                          <div className="timeline-content">
                            <h3>Application Start</h3>
                            <p>{formatDate(exam.upcomingDates.applicationStart)}</p>
                          </div>
                        </div>
                        
                        <div className="timeline-item">
                          <div className="timeline-marker application-end"></div>
                          <div className="timeline-content">
                            <h3>Application End</h3>
                            <p>{formatDate(exam.upcomingDates.applicationEnd)}</p>
                          </div>
                        </div>
                        
                        <div className="timeline-item">
                          <div className="timeline-marker exam-date"></div>
                          <div className="timeline-content">
                            <h3>Exam Date</h3>
                            <p>{formatDate(exam.upcomingDates.examDate)}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="dates-alert">
                        <AlertCircle size={20} />
                        <p>Mark these dates in your calendar and set reminders to avoid missing important deadlines.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="no-dates">
                      <Calendar size={48} />
                      <p>Exam dates will be announced soon. Stay tuned for updates!</p>
                    </div>
                  )}
                </div>
              )}

              {/* Other tabs content would go here */}
              {activeTab === 'pattern' && (
                <div className="tab-content">
                  <h2 className="tab-title">Exam Pattern</h2>
                  <p>Detailed exam pattern information will be available soon.</p>
                </div>
              )}

              {activeTab === 'syllabus' && (
                <div className="tab-content">
                  <h2 className="tab-title">Syllabus</h2>
                  <p>Comprehensive syllabus breakdown will be available soon.</p>
                </div>
              )}

              {activeTab === 'preparation' && (
                <div className="tab-content">
                  <h2 className="tab-title">Preparation Tips</h2>
                  <p>Expert preparation strategies and tips will be available soon.</p>
                </div>
              )}
            </div>
            
            {/* Sidebar */}
            <div className="sidebar-content">
              <div className="sidebar-card">
                <h3>Quick Apply</h3>
                <p>Ready to apply for this exam?</p>
                <button className="apply-button">
                  <ExternalLink size={16} />
                  Apply Now
                </button>
              </div>
              
              <div className="sidebar-card">
                <h3>Popularity Score</h3>
                <div className="popularity-display">
                  <div className="score-circle">
                    <span className="score-number">{exam.popularityScore}%</span>
                  </div>
                  <p>Based on student interest and success rate</p>
                </div>
              </div>
              
              <div className="sidebar-card">
                <h3>Related Exams</h3>
                <div className="related-exams">
                  {examDummyData
                    .filter(e => e.category === exam.category && e.id !== exam.id)
                    .slice(0, 3)
                    .map(relatedExam => (
                      <div 
                        key={relatedExam.id} 
                        className="related-exam-item"
                        onClick={() => navigate(`/exam/${relatedExam.slug}`)}
                      >
                        <span className="related-exam-name">{relatedExam.name}</span>
                        <span className="related-exam-body">{relatedExam.conductingBodyAcronym}</span>
                      </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamDetailPage;