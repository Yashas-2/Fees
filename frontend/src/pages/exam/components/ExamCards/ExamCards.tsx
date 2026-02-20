import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  Users, 
  BookOpen, 
  Award, 
  TrendingUp, 
  MapPin, 
  DollarSign,
  Star,
  Zap
} from 'lucide-react';
import { ExamCardData } from '../../data/examData';
import './ExamCards.css';

interface ExamCardsProps {
  exams: ExamCardData[];
}

const ExamCards: React.FC<ExamCardsProps> = ({ exams }) => {
  const navigate = useNavigate();
  
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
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

  const getModeIcon = (mode: string) => {
    switch (mode) {
      case 'Online': return '💻';
      case 'Offline': return '📝';
      case 'Hybrid': return '🔄';
      default: return '📋';
    }
  };

  const handleExamClick = (slug: string) => {
    navigate(`/exam/${slug}`);
  };

  return (
    <div className="exam-cards-container">
      <div className="exam-cards-grid">
        {exams.map((exam) => (
          <div 
            key={exam.id} 
            className={`exam-card ${exam.isPopular ? 'popular' : ''} ${exam.isTrending ? 'trending' : ''}`}
            onClick={() => handleExamClick(exam.slug)}
          >
            {/* Card Header */}
            <div className="exam-card-header">
              <div className="exam-info">
                <div className="exam-title-section">
                  <h3 className="exam-title">{exam.name}</h3>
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
                </div>
                <p className="conducting-body">
                  {exam.conductingBody} ({exam.conductingBodyAcronym})
                </p>
              </div>
              <div className="exam-logo">
                {exam.logo ? (
                  <img src={exam.logo} alt={exam.name} />
                ) : (
                  <div className="default-logo">
                    {exam.conductingBodyAcronym.charAt(0)}
                  </div>
                )}
              </div>
            </div>

            {/* Card Content */}
            <div className="exam-card-content">
              {/* Key Stats */}
              <div className="exam-stats">
                <div className="stat-item">
                  <BookOpen size={16} className="stat-icon" />
                  <span className="stat-value">{exam.category}</span>
                </div>
                <div className="stat-item">
                  <Clock size={16} className="stat-icon" />
                  <span className="stat-value">{exam.duration}</span>
                </div>
                <div className="stat-item">
                  <span className="mode-icon">{getModeIcon(exam.mode)}</span>
                  <span className="stat-value">{exam.mode}</span>
                </div>
              </div>

              {/* Exam Details */}
              <div className="exam-details">
                <div className="detail-row">
                  <span className="detail-label">Eligibility:</span>
                  <span className="detail-value">{exam.eligibility}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Papers:</span>
                  <span className="detail-value">{exam.totalPapers}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Total Marks:</span>
                  <span className="detail-value">{exam.totalMarks}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Difficulty:</span>
                  <span className={`difficulty-badge ${getDifficultyColor(exam.difficultyLevel)}`}>
                    {exam.difficultyLevel}
                  </span>
                </div>
              </div>

              {/* Upcoming Dates */}
              {exam.upcomingDates && (
                <div className="upcoming-dates">
                  <h4 className="dates-title">
                    <Calendar size={16} />
                    Important Dates
                  </h4>
                  <div className="dates-grid">
                    <div className="date-item">
                      <span className="date-label">Application Start</span>
                      <span className="date-value">{formatDate(exam.upcomingDates.applicationStart)}</span>
                    </div>
                    <div className="date-item">
                      <span className="date-label">Application End</span>
                      <span className="date-value">{formatDate(exam.upcomingDates.applicationEnd)}</span>
                    </div>
                    <div className="date-item">
                      <span className="date-label">Exam Date</span>
                      <span className="date-value">{formatDate(exam.upcomingDates.examDate)}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Key Highlights */}
              <div className="key-highlights">
                <h4 className="highlights-title">
                  <Zap size={16} />
                  Key Highlights
                </h4>
                <ul className="highlights-list">
                  {exam.keyHighlights.slice(0, 3).map((highlight, index) => (
                    <li key={index} className="highlight-item">
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer Info */}
              <div className="exam-footer">
                <div className="footer-stats">
                  <div className="footer-stat">
                    <DollarSign size={14} />
                    <span>₹{exam.applicationFee.general}</span>
                  </div>
                  <div className="footer-stat">
                    <Users size={14} />
                    <span>{exam.jobOpportunities.toLocaleString()} jobs</span>
                  </div>
                  <div className="footer-stat">
                    <Award size={14} />
                    <span>{exam.averageSalary}</span>
                  </div>
                </div>
                
                <div className="view-details-btn">
                  View Details →
                </div>
              </div>
            </div>

            {/* Popularity Score */}
            <div className="popularity-score">
              <div className="score-bar">
                <div 
                  className="score-fill" 
                  style={{ width: `${exam.popularityScore}%` }}
                ></div>
              </div>
              <span className="score-text">{exam.popularityScore}% match</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExamCards;