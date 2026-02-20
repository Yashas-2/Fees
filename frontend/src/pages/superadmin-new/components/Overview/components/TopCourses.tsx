/**
 * TopCourses Component
 * Displays top performing courses with stats
 */

import React from 'react';
import { topCoursesData } from '../data/dashboardData';
import { Star, Users, TrendingUp, DollarSign } from 'lucide-react';

const TopCourses: React.FC = () => {
  return (
    <div className="dashboard-section">
      <div className="section-header">
        <h3 className="section-title">
          <TrendingUp className="w-5 h-5" />
          Top Performing Courses
        </h3>
      </div>
      <div className="section-content">
        <div className="courses-list">
          {topCoursesData.map((course, index) => (
            <div key={course.id} className="course-item">
              <div className="course-thumbnail">
                {course.thumbnail}
              </div>
              
              <div className="course-content">
                <div className="course-title">{course.title}</div>
                <div className="course-instructor">by {course.instructor}</div>
                
                <div className="course-stats">
                  <div className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {course.students.toLocaleString()} students
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-yellow-500" />
                    {course.rating}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="course-revenue">{course.revenue}</div>
                <div className="course-growth">{course.growth}</div>
              </div>
              
              <div className="text-gray-400 text-sm font-bold ml-4">
                #{index + 1}
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-4 text-center">
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
            View All Courses
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopCourses;
