import React from 'react';
import { TrendingUp, Users, BookOpen, Award, Calendar, Target } from 'lucide-react';
import './ExamHighlights.css';

const ExamHighlights: React.FC = () => {
  const highlights = [
    {
      icon: <TrendingUp className="highlight-icon" />,
      title: "500+ Exams",
      description: "Comprehensive database covering all major competitive exams across India",
      color: "blue",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Users className="highlight-icon" />,
      title: "2.5M+ Students",
      description: "Trusted by millions of students nationwide with proven results",
      color: "green",
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      icon: <BookOpen className="highlight-icon" />,
      title: "Updated Daily",
      description: "Latest exam dates, eligibility, and syllabus information updated daily",
      color: "purple",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Award className="highlight-icon" />,
      title: "95% Success Rate",
      description: "Outstanding track record of helping students achieve their career goals",
      color: "orange",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Calendar className="highlight-icon" />,
      title: "Real-time Alerts",
      description: "Instant notifications about important exam dates and changes",
      color: "red",
      gradient: "from-rose-500 to-pink-500"
    },
    {
      icon: <Target className="highlight-icon" />,
      title: "AI-Powered Matching",
      description: "Smart algorithm finds the perfect exam based on your profile",
      color: "indigo",
      gradient: "from-indigo-500 to-purple-500"
    }
  ];

  const popularCategories = [
    { name: "Engineering", count: 45, trend: "+12%" },
    { name: "Medical", count: 38, trend: "+8%" },
    { name: "Management", count: 52, trend: "+15%" },
    { name: "Government Jobs", count: 120, trend: "+25%" },
    { name: "Banking", count: 35, trend: "+5%" },
    { name: "Defense", count: 28, trend: "+18%" }
  ];

  return (
    <div className="exam-highlights">
      <div className="container mx-auto px-4 py-12">
        {/* Main Highlights Grid */}
        <div className="highlights-grid">
          {highlights.map((highlight, index) => (
            <div key={index} className={`highlight-card ${highlight.color}`}>
              <div className="card-glow"></div>
              <div className="highlight-content">
                <div className="icon-container">
                  {highlight.icon}
                </div>
                <h3 className="highlight-title">{highlight.title}</h3>
                <p className="highlight-description">{highlight.description}</p>
                <div className="card-footer">
                  <span className="learn-more">Learn More →</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Popular Categories Section */}
        <div className="popular-section">
          <div className="section-header">
            <h2 className="section-title">Popular Exam Categories</h2>
            <p className="section-subtitle">Explore the most sought-after exam categories</p>
          </div>
          
          <div className="categories-grid">
            {popularCategories.map((category, index) => (
              <div key={index} className="category-card">
                <div className="category-info">
                  <h4 className="category-name">{category.name}</h4>
                  <div className="category-stats">
                    <span className="category-count">{category.count} exams</span>
                    <span className="category-trend">{category.trend}</span>
                  </div>
                </div>
                <div className="category-arrow">
                  →
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="quick-stats">
          <div className="stats-card">
            <div className="stat-number">2.5M+</div>
            <div className="stat-label">Monthly Visitors</div>
          </div>
          <div className="stats-card">
            <div className="stat-number">95%</div>
            <div className="stat-label">Success Rate</div>
          </div>
          <div className="stats-card">
            <div className="stat-number">24/7</div>
            <div className="stat-label">Support Available</div>
          </div>
          <div className="stats-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">States Covered</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamHighlights;