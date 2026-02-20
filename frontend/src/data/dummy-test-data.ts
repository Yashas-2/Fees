/**
 * Dummy Test Result Data
 * Individual user test results with realistic question responses
 * 15 users, 10 tests each, 5-10 questions per test
 */

// User mapping data (separate as you mentioned)
export const USER_INSTITUTION_MAPPING = [
  { userId: 'user_001', userName: 'Rahul Kumar', branchId: 'cse_ai_ml', departmentId: 'computer_science', collegeId: 'abc_engineering', universityId: 'vtu' },
  { userId: 'user_002', userName: 'Priya Sharma', branchId: 'cse_cyber_security', departmentId: 'computer_science', collegeId: 'abc_engineering', universityId: 'vtu' },
  { userId: 'user_003', userName: 'Amit Patel', branchId: 'ece_vlsi', departmentId: 'electronics', collegeId: 'xyz_institute', universityId: 'vtu' },
  { userId: 'user_004', userName: 'Sneha Reddy', branchId: 'cse_data_science', departmentId: 'computer_science', collegeId: 'abc_engineering', universityId: 'vtu' },
  { userId: 'user_005', userName: 'Vikram Singh', branchId: 'mech_automobile', departmentId: 'mechanical', collegeId: 'pqr_college', universityId: 'vtu' },
  { userId: 'user_006', userName: 'Kavya Nair', branchId: 'cse_ai_ml', departmentId: 'computer_science', collegeId: 'abc_engineering', universityId: 'vtu' },
  { userId: 'user_007', userName: 'Arjun Gupta', branchId: 'civil_structural', departmentId: 'civil', collegeId: 'pqr_college', universityId: 'vtu' },
  { userId: 'user_008', userName: 'Meera Das', branchId: 'ece_communication', departmentId: 'electronics', collegeId: 'xyz_institute', universityId: 'vtu' },
  { userId: 'user_009', userName: 'Kiran Joshi', branchId: 'cse_full_stack', departmentId: 'computer_science', collegeId: 'abc_engineering', universityId: 'vtu' },
  { userId: 'user_010', userName: 'Deepika Roy', branchId: 'ise_software', departmentId: 'information_science', collegeId: 'xyz_institute', universityId: 'vtu' },
  { userId: 'user_011', userName: 'Ravi Krishnan', branchId: 'mech_thermal', departmentId: 'mechanical', collegeId: 'pqr_college', universityId: 'vtu' },
  { userId: 'user_012', userName: 'Pooja Agarwal', branchId: 'cse_cyber_security', departmentId: 'computer_science', collegeId: 'abc_engineering', universityId: 'vtu' },
  { userId: 'user_013', userName: 'Suresh Yadav', branchId: 'civil_environmental', departmentId: 'civil', collegeId: 'pqr_college', universityId: 'vtu' },
  { userId: 'user_014', userName: 'Anita Kumari', branchId: 'ece_embedded', departmentId: 'electronics', collegeId: 'xyz_institute', universityId: 'vtu' },
  { userId: 'user_015', userName: 'Rohit Verma', branchId: 'ise_cloud', departmentId: 'information_science', collegeId: 'xyz_institute', universityId: 'vtu' },
];

// Institution hierarchy data
export const INSTITUTION_HIERARCHY = {
  universities: [
    { id: 'vtu', name: 'Visvesvaraya Technological University' }
  ],
  colleges: [
    { id: 'abc_engineering', name: 'ABC Engineering College', universityId: 'vtu' },
    { id: 'xyz_institute', name: 'XYZ Institute of Technology', universityId: 'vtu' },
    { id: 'pqr_college', name: 'PQR College of Engineering', universityId: 'vtu' }
  ],
  departments: [
    { id: 'computer_science', name: 'Computer Science & Engineering' },
    { id: 'information_science', name: 'Information Science & Engineering' },
    { id: 'electronics', name: 'Electronics & Communication' },
    { id: 'mechanical', name: 'Mechanical Engineering' },
    { id: 'civil', name: 'Civil Engineering' }
  ],
  branches: [
    { id: 'cse_ai_ml', name: 'AI & Machine Learning', departmentId: 'computer_science' },
    { id: 'cse_data_science', name: 'Data Science', departmentId: 'computer_science' },
    { id: 'cse_cyber_security', name: 'Cyber Security', departmentId: 'computer_science' },
    { id: 'cse_full_stack', name: 'Full Stack Development', departmentId: 'computer_science' },
    { id: 'ise_software', name: 'Software Engineering', departmentId: 'information_science' },
    { id: 'ise_cloud', name: 'Cloud Computing', departmentId: 'information_science' },
    { id: 'ece_vlsi', name: 'VLSI Design', departmentId: 'electronics' },
    { id: 'ece_communication', name: 'Communication Systems', departmentId: 'electronics' },
    { id: 'ece_embedded', name: 'Embedded Systems', departmentId: 'electronics' },
    { id: 'mech_automobile', name: 'Automobile Engineering', departmentId: 'mechanical' },
    { id: 'mech_thermal', name: 'Thermal Engineering', departmentId: 'mechanical' },
    { id: 'civil_structural', name: 'Structural Engineering', departmentId: 'civil' },
    { id: 'civil_environmental', name: 'Environmental Engineering', departmentId: 'civil' }
  ]
};

// Test definitions
const TEST_TEMPLATES = [
  { id: 'test_001', name: 'Data Structures & Algorithms - Mid Term', subjectId: 'dsa', duration: 120, maxMarks: 50 },
  { id: 'test_002', name: 'Database Management Systems - Quiz', subjectId: 'dbms', duration: 60, maxMarks: 30 },
  { id: 'test_003', name: 'Operating Systems - Final Exam', subjectId: 'os', duration: 180, maxMarks: 100 },
  { id: 'test_004', name: 'Computer Networks - Assignment', subjectId: 'cn', duration: 90, maxMarks: 40 },
  { id: 'test_005', name: 'Software Engineering - Project Viva', subjectId: 'se', duration: 45, maxMarks: 25 },
  { id: 'test_006', name: 'Machine Learning - Lab Test', subjectId: 'ml', duration: 150, maxMarks: 75 },
  { id: 'test_007', name: 'Web Development - Practical', subjectId: 'web', duration: 120, maxMarks: 60 },
  { id: 'test_008', name: 'Mobile App Development - Sprint Review', subjectId: 'mobile', duration: 75, maxMarks: 35 },
  { id: 'test_009', name: 'Artificial Intelligence - Theory', subjectId: 'ai', duration: 180, maxMarks: 100 },
  { id: 'test_010', name: 'Cyber Security - Incident Response', subjectId: 'security', duration: 90, maxMarks: 45 }
];

// Question bank with realistic content
const QUESTION_BANK = {
  dsa: [
    { id: 'dsa_q1', text: 'What is the time complexity of binary search?', type: 'mcq', difficulty: 'easy', maxMarks: 2, correctAnswer: 'O(log n)' },
    { id: 'dsa_q2', text: 'Implement a function to reverse a linked list', type: 'coding', difficulty: 'medium', maxMarks: 8, correctAnswer: 'reverselist_code' },
    { id: 'dsa_q3', text: 'Which sorting algorithm is most efficient for large datasets?', type: 'mcq', difficulty: 'medium', maxMarks: 3, correctAnswer: 'Quick Sort' },
    { id: 'dsa_q4', text: 'Explain the concept of dynamic programming with examples', type: 'essay', difficulty: 'hard', maxMarks: 10, correctAnswer: 'dp_explanation' },
    { id: 'dsa_q5', text: 'What is the space complexity of merge sort?', type: 'mcq', difficulty: 'easy', maxMarks: 2, correctAnswer: 'O(n)' },
    { id: 'dsa_q6', text: 'Implement BFS traversal for a graph', type: 'coding', difficulty: 'hard', maxMarks: 12, correctAnswer: 'bfs_code' },
    { id: 'dsa_q7', text: 'Which data structure is best for implementing recursion?', type: 'mcq', difficulty: 'easy', maxMarks: 2, correctAnswer: 'Stack' },
    { id: 'dsa_q8', text: 'Find the longest common subsequence of two strings', type: 'coding', difficulty: 'hard', maxMarks: 15, correctAnswer: 'lcs_code' }
  ],
  dbms: [
    { id: 'dbms_q1', text: 'What is ACID properties in database?', type: 'essay', difficulty: 'medium', maxMarks: 6, correctAnswer: 'acid_explanation' },
    { id: 'dbms_q2', text: 'Write SQL query to find second highest salary', type: 'coding', difficulty: 'medium', maxMarks: 5, correctAnswer: 'sql_second_highest' },
    { id: 'dbms_q3', text: 'Which normal form eliminates transitive dependency?', type: 'mcq', difficulty: 'medium', maxMarks: 3, correctAnswer: '3NF' },
    { id: 'dbms_q4', text: 'Explain different types of database joins', type: 'essay', difficulty: 'easy', maxMarks: 4, correctAnswer: 'joins_explanation' },
    { id: 'dbms_q5', text: 'What is the purpose of indexing in databases?', type: 'essay', difficulty: 'easy', maxMarks: 4, correctAnswer: 'indexing_purpose' },
    { id: 'dbms_q6', text: 'Write a stored procedure to calculate employee bonus', type: 'coding', difficulty: 'hard', maxMarks: 8, correctAnswer: 'stored_procedure_code' }
  ],
  os: [
    { id: 'os_q1', text: 'What is the difference between process and thread?', type: 'essay', difficulty: 'medium', maxMarks: 8, correctAnswer: 'process_thread_diff' },
    { id: 'os_q2', text: 'Which scheduling algorithm has the shortest average waiting time?', type: 'mcq', difficulty: 'medium', maxMarks: 4, correctAnswer: 'SJF' },
    { id: 'os_q3', text: 'Explain deadlock prevention techniques', type: 'essay', difficulty: 'hard', maxMarks: 12, correctAnswer: 'deadlock_prevention' },
    { id: 'os_q4', text: 'What is virtual memory?', type: 'essay', difficulty: 'easy', maxMarks: 6, correctAnswer: 'virtual_memory_explanation' },
    { id: 'os_q5', text: 'Implement producer-consumer problem using semaphores', type: 'coding', difficulty: 'hard', maxMarks: 15, correctAnswer: 'producer_consumer_code' },
    { id: 'os_q6', text: 'Which page replacement algorithm is optimal?', type: 'mcq', difficulty: 'medium', maxMarks: 4, correctAnswer: 'Optimal Algorithm' },
    { id: 'os_q7', text: 'Explain different types of system calls', type: 'essay', difficulty: 'medium', maxMarks: 8, correctAnswer: 'system_calls_types' }
  ],
  cn: [
    { id: 'cn_q1', text: 'What are the layers in OSI model?', type: 'essay', difficulty: 'easy', maxMarks: 6, correctAnswer: 'osi_layers' },
    { id: 'cn_q2', text: 'Which protocol is used for email transmission?', type: 'mcq', difficulty: 'easy', maxMarks: 2, correctAnswer: 'SMTP' },
    { id: 'cn_q3', text: 'Explain TCP vs UDP differences', type: 'essay', difficulty: 'medium', maxMarks: 8, correctAnswer: 'tcp_udp_diff' },
    { id: 'cn_q4', text: 'What is subnetting and why is it used?', type: 'essay', difficulty: 'medium', maxMarks: 6, correctAnswer: 'subnetting_explanation' },
    { id: 'cn_q5', text: 'Calculate the subnet mask for /24 network', type: 'coding', difficulty: 'medium', maxMarks: 4, correctAnswer: '255.255.255.0' },
    { id: 'cn_q6', text: 'Which routing algorithm is used in OSPF?', type: 'mcq', difficulty: 'hard', maxMarks: 3, correctAnswer: 'Dijkstra' }
  ],
  ml: [
    { id: 'ml_q1', text: 'What is overfitting in machine learning?', type: 'essay', difficulty: 'medium', maxMarks: 8, correctAnswer: 'overfitting_explanation' },
    { id: 'ml_q2', text: 'Which algorithm is best for linear regression?', type: 'mcq', difficulty: 'easy', maxMarks: 3, correctAnswer: 'Gradient Descent' },
    { id: 'ml_q3', text: 'Implement k-means clustering algorithm', type: 'coding', difficulty: 'hard', maxMarks: 15, correctAnswer: 'kmeans_code' },
    { id: 'ml_q4', text: 'Explain bias-variance tradeoff', type: 'essay', difficulty: 'hard', maxMarks: 10, correctAnswer: 'bias_variance_explanation' },
    { id: 'ml_q5', text: 'What is cross-validation?', type: 'essay', difficulty: 'medium', maxMarks: 6, correctAnswer: 'cross_validation_explanation' },
    { id: 'ml_q6', text: 'Which activation function is most commonly used in deep learning?', type: 'mcq', difficulty: 'easy', maxMarks: 2, correctAnswer: 'ReLU' }
  ]
};

// Generate realistic test attempt data
function generateTestAttempt(userId: string, testTemplate: any, attemptNumber: number = 1): any {
  const startTime = new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000); // Last 30 days
  const actualDuration = Math.floor(testTemplate.duration * (0.6 + Math.random() * 0.4) * 60); // 60-100% of allowed time
  const endTime = new Date(startTime.getTime() + actualDuration * 1000);
  
  // Get user mapping
  const userMapping = USER_INSTITUTION_MAPPING.find(u => u.userId === userId)!;
  
  // Select questions for this test (5-10 questions)
  const subjectQuestions = QUESTION_BANK[testTemplate.subjectId as keyof typeof QUESTION_BANK] || [];
  const numQuestions = Math.floor(Math.random() * 6) + 5; // 5-10 questions
  const selectedQuestions = subjectQuestions.slice(0, numQuestions);
  
  // Generate question responses
  const questionResponses = selectedQuestions.map((question, index) => {
    const timeSpent = Math.floor(Math.random() * 300) + 60; // 1-5 minutes per question
    const questionStartTime = new Date(startTime.getTime() + index * timeSpent * 1000);
    
    // Determine if answer is correct (60-90% accuracy based on difficulty)
    let accuracyRate = 0.7; // Default 70%
    if (question.difficulty === 'easy') accuracyRate = 0.85;
    else if (question.difficulty === 'medium') accuracyRate = 0.70;
    else if (question.difficulty === 'hard') accuracyRate = 0.55;
    
    // Add some randomness to simulate individual student ability
    const studentAbility = 0.6 + Math.random() * 0.4; // 60-100% ability
    const isCorrect = Math.random() < (accuracyRate * studentAbility);
    
    // Generate realistic user answers
    let userAnswer = '';
    if (question.type === 'mcq') {
      const options = ['A', 'B', 'C', 'D'];
      userAnswer = isCorrect ? question.correctAnswer : options[Math.floor(Math.random() * options.length)];
    } else if (question.type === 'coding') {
      userAnswer = isCorrect ? 'correct_code_implementation' : 'partial_code_attempt';
    } else if (question.type === 'essay') {
      userAnswer = isCorrect ? 'comprehensive_answer' : 'basic_answer';
    }
    
    const marksAwarded = isCorrect ? question.maxMarks : Math.floor(question.maxMarks * (Math.random() * 0.3)); // Partial marks for wrong answers
    
    return {
      questionId: question.id,
      questionType: question.type,
      questionText: question.text,
      subjectId: testTemplate.subjectId,
      courseId: `course_${testTemplate.subjectId}`,
      chapterId: `chapter_${Math.floor(Math.random() * 5) + 1}`,
      topicId: `topic_${Math.floor(Math.random() * 10) + 1}`,
      difficulty: question.difficulty,
      category: ['knowledge_based', 'application', 'analysis'][Math.floor(Math.random() * 3)],
      bloomLevel: ['remember', 'understand', 'apply', 'analyze'][Math.floor(Math.random() * 4)],
      maxMarks: question.maxMarks,
      marksAwarded,
      negativeMarkApplied: !isCorrect && question.type === 'mcq' ? 0.25 : 0,
      isCorrect,
      userAnswer,
      correctAnswer: question.correctAnswer,
      questionStartedAt: questionStartTime.toISOString(),
      questionSubmittedAt: new Date(questionStartTime.getTime() + timeSpent * 1000).toISOString(),
      timeSpentOnQuestion: timeSpent,
      answerChanges: Math.floor(Math.random() * 3),
      confidenceLevel: ['high', 'medium', 'low'][Math.floor(Math.random() * 3)],
      wasGuessed: timeSpent < 90 && !isCorrect,
      reviewedCount: Math.floor(Math.random() * 2)
    };
  });
  
  // Calculate totals
  const totalQuestions = questionResponses.length;
  const answeredQuestions = questionResponses.length; // All questions answered for simplicity
  const correctAnswers = questionResponses.filter(q => q.isCorrect).length;
  const userScoredMarks = questionResponses.reduce((sum, q) => sum + q.marksAwarded, 0);
  const percentage = (userScoredMarks / testTemplate.maxMarks) * 100;
  
  // Determine grade
  let grade = 'fail';
  if (percentage >= 75) grade = 'distinction';
  else if (percentage >= 60) grade = 'first_class';
  else if (percentage >= 50) grade = 'second_class';
  else if (percentage >= 40) grade = 'pass';
  
  return {
    attemptId: `att_${userId}_${testTemplate.id}_${String(attemptNumber).padStart(3, '0')}`,
    userId,
    testId: testTemplate.id,
    attemptNumber,
    testName: testTemplate.name,
    testType: ['practice', 'mock', 'live', 'exam'][Math.floor(Math.random() * 4)],
    maxPossibleMarks: testTemplate.maxMarks,
    passmark: Math.floor(testTemplate.maxMarks * 0.4), // 40% pass mark
    distinctionMark: Math.floor(testTemplate.maxMarks * 0.75), // 75% distinction
    firstClassMark: Math.floor(testTemplate.maxMarks * 0.6), // 60% first class
    secondClassMark: Math.floor(testTemplate.maxMarks * 0.5), // 50% second class
    startedAt: startTime.toISOString(),
    submittedAt: endTime.toISOString(),
    totalTimeTaken: actualDuration,
    timeAllowed: testTemplate.duration * 60, // Convert minutes to seconds
    userScoredMarks,
    totalQuestions,
    answeredQuestions,
    correctAnswers,
    incorrectAnswers: answeredQuestions - correctAnswers,
    skippedQuestions: 0, // All answered for simplicity
    attemptStatus: 'completed',
    language: 'en',
    negativeMarkingEnabled: true,
    negativeMarkingRule: '-0.25 per wrong MCQ',
    courseId: `course_${testTemplate.subjectId}`,
    subjectId: testTemplate.subjectId,
    academicYear: '2025-26',
    semester: Math.random() > 0.5 ? '1' : '2',
    universityId: userMapping.universityId,
    collegeId: userMapping.collegeId,
    departmentId: userMapping.departmentId,
    branchId: userMapping.branchId,
    grade,
    percentage: Math.round(percentage * 100) / 100,
    deviceInfo: {
      browser: ['Chrome 118', 'Firefox 119', 'Safari 17'][Math.floor(Math.random() * 3)],
      os: ['Windows 11', 'macOS 14', 'Ubuntu 22.04'][Math.floor(Math.random() * 3)],
      screenResolution: ['1920x1080', '1366x768', '2560x1440'][Math.floor(Math.random() * 3)],
      ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`
    },
    proctoringScore: Math.floor(Math.random() * 30) + 70, // 70-100
    proctoringFlags: Math.random() > 0.8 ? ['tab_switch_1'] : [],
    questionResponses
  };
}

// Generate test attempts for all users
export const DUMMY_TEST_ATTEMPTS = (() => {
  const allAttempts: any[] = [];
  
  USER_INSTITUTION_MAPPING.forEach(user => {
    TEST_TEMPLATES.forEach((test, testIndex) => {
      // Some users might have multiple attempts at same test
      const numAttempts = Math.random() > 0.7 ? 2 : 1; // 30% chance of 2 attempts
      
      for (let attemptNum = 1; attemptNum <= numAttempts; attemptNum++) {
        const attempt = generateTestAttempt(user.userId, test, attemptNum);
        allAttempts.push(attempt);
      }
    });
  });
  
  return allAttempts;
})();

// Additional analytics data derived from test attempts
export const ANALYTICS_SUMMARY = {
  totalUsers: USER_INSTITUTION_MAPPING.length,
  totalTests: TEST_TEMPLATES.length,
  totalAttempts: DUMMY_TEST_ATTEMPTS.length,
  averageScore: DUMMY_TEST_ATTEMPTS.reduce((sum, attempt) => sum + attempt.userScoredMarks, 0) / DUMMY_TEST_ATTEMPTS.length,
  averagePercentage: DUMMY_TEST_ATTEMPTS.reduce((sum, attempt) => sum + attempt.percentage, 0) / DUMMY_TEST_ATTEMPTS.length,
  passRate: (DUMMY_TEST_ATTEMPTS.filter(attempt => attempt.percentage >= 40).length / DUMMY_TEST_ATTEMPTS.length) * 100,
  distinctionRate: (DUMMY_TEST_ATTEMPTS.filter(attempt => attempt.grade === 'distinction').length / DUMMY_TEST_ATTEMPTS.length) * 100
};

console.log('Dummy test data generated:', {
  users: USER_INSTITUTION_MAPPING.length,
  tests: TEST_TEMPLATES.length,
  attempts: DUMMY_TEST_ATTEMPTS.length,
  avgScore: Math.round(ANALYTICS_SUMMARY.averageScore * 100) / 100,
  avgPercentage: Math.round(ANALYTICS_SUMMARY.averagePercentage * 100) / 100
});