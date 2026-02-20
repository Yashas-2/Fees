/**
 * SelectWizard Usage Examples
 * Purpose: Demonstrate how to use the SelectWizard component for different scenarios
 */

import React, { useState } from 'react';
import { SelectWizard, SelectWizardProps, SelectWizardResult } from '../index';

// =================== EXAMPLE DATA ===================

// User data for test series creation
const sampleUsers = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Student', department: 'Computer Science', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Teacher', department: 'Mathematics', status: 'Active' },
  { id: 3, name: 'Bob Wilson', email: 'bob@example.com', role: 'Student', department: 'Physics', status: 'Inactive' },
  { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Admin', department: 'Computer Science', status: 'Active' },
  { id: 5, name: 'Charlie Davis', email: 'charlie@example.com', role: 'Student', department: 'Chemistry', status: 'Active' }
];

// Course data for program creation
const sampleCourses = [
  { id: 1, title: 'React Fundamentals', category: 'Frontend', duration: '8 weeks', level: 'Beginner', Marks: 100 },
  { id: 2, title: 'Node.js Backend', category: 'Backend', duration: '6 weeks', level: 'Intermediate', Marks: 120 },
  { id: 3, title: 'Database Design', category: 'Database', duration: '4 weeks', level: 'Advanced', Marks: 80 },
  { id: 4, title: 'UI/UX Design', category: 'Design', duration: '10 weeks', level: 'Beginner', Marks: 90 },
  { id: 5, title: 'DevOps Basics', category: 'Infrastructure', duration: '5 weeks', level: 'Intermediate', Marks: 110 }
];

// Question data (similar to TestCreateWizard)
const sampleQuestions = [
  { id: 1, Question: 'What is React?', Question_Type: 'MCQ', Difficulty: 'Easy', Category: 'React', Marks: 2 },
  { id: 2, Question: 'Explain useState hook', Question_Type: 'Descriptive', Difficulty: 'Medium', Category: 'React', Marks: 5 },
  { id: 3, Question: 'What is Node.js?', Question_Type: 'MCQ', Difficulty: 'Easy', Category: 'Backend', Marks: 2 },
  { id: 4, Question: 'Database normalization', Question_Type: 'MCQ', Difficulty: 'Hard', Category: 'Database', Marks: 3 }
];

// =================== EXAMPLE 1: TEST SERIES CREATION ===================

export const TestSeriesCreationExample: React.FC = () => {
  const [result, setResult] = useState<SelectWizardResult<typeof sampleUsers[0]> | null>(null);

  const config: SelectWizardProps<typeof sampleUsers[0]> = {
    availableData: sampleUsers,
    displayConfig: {
      itemKeyField: 'id',
      displayFields: [
        { key: 'name', label: 'User Name', type: 'text' },
        { key: 'email', label: 'Email', type: 'text' },
        { key: 'role', label: 'Role', type: 'badge' },
        { key: 'department', label: 'Department', type: 'text' },
        { key: 'status', label: 'Status', type: 'badge' }
      ],
      searchFields: ['name', 'email', 'department'],
      badges: [
        { field: 'role', colorMap: { 'Student': 'blue', 'Teacher': 'green', 'Admin': 'purple' } },
        { field: 'status', colorMap: { 'Active': 'green', 'Inactive': 'red' } }
      ]
    },
    generalInfoConfig: {
      title: 'Create Test Series',
      subtitle: 'Select users who will have access to this test series',
      showCounter: true,
      fields: [
        { name: 'seriesName', type: 'text', label: 'Series Name', required: true, placeholder: 'Enter series name' },
        { name: 'description', type: 'textarea', label: 'Description', placeholder: 'Enter description' },
        { name: 'startDate', type: 'date', label: 'Start Date', required: true },
        { name: 'endDate', type: 'date', label: 'End Date', required: true },
        { name: 'isPublic', type: 'checkbox', label: 'Make this series public' }
      ]
    },
    features: {
      search: true,
      filter: true,
      dragDrop: true,
      bulkOperations: true,
      viewToggle: true,
      fullscreen: true,
      undo: true
    },
    onSave: (data) => {
      setResult(data);
      console.log('Test Series Created:', data);
    },
    onCancel: () => {
      console.log('Test series creation cancelled');
    }
  };

  return (
    <div>
      <h2>Test Series Creation Example</h2>
      {result ? (
        <div className="bg-green-50 p-4 rounded-lg">
          <h3>Test Series Created Successfully!</h3>
          <p><strong>Name:</strong> {result.generalInfo.seriesName}</p>
          <p><strong>Selected Users:</strong> {result.selectedItems.length}</p>
          <p><strong>User Names:</strong> {result.selectedItems.map(u => u.name).join(', ')}</p>
        </div>
      ) : (
        <SelectWizard {...config} />
      )}
    </div>
  );
};

// =================== EXAMPLE 2: PROGRAM CREATION ===================

export const ProgramCreationExample: React.FC = () => {
  const [result, setResult] = useState<SelectWizardResult<typeof sampleCourses[0]> | null>(null);

  const config: SelectWizardProps<typeof sampleCourses[0]> = {
    availableData: sampleCourses,
    displayConfig: {
      itemKeyField: 'id',
      displayFields: [
        { key: 'title', label: 'Course Title', type: 'text' },
        { key: 'category', label: 'Category', type: 'badge' },
        { key: 'duration', label: 'Duration', type: 'text' },
        { key: 'level', label: 'Level', type: 'badge' },
        { key: 'Marks', label: 'Credits', type: 'number' }
      ],
      searchFields: ['title', 'category', 'level'],
      badges: [
        { field: 'category', colorMap: { 'Frontend': 'blue', 'Backend': 'green', 'Database': 'purple', 'Design': 'pink', 'Infrastructure': 'orange' } },
        { field: 'level', colorMap: { 'Beginner': 'green', 'Intermediate': 'yellow', 'Advanced': 'red' } }
      ]
    },
    generalInfoConfig: {
      title: 'Create Learning Program',
      subtitle: 'Select courses to include in this learning program',
      showCounter: true,
      fields: [
        { name: 'programName', type: 'text', label: 'Program Name', required: true, placeholder: 'Enter program name' },
        { name: 'description', type: 'textarea', label: 'Description', placeholder: 'Enter program description' },
        { name: 'category', type: 'select', label: 'Program Category', required: true, options: [
          { value: 'fullstack', label: 'Full Stack Development' },
          { value: 'frontend', label: 'Frontend Development' },
          { value: 'backend', label: 'Backend Development' },
          { value: 'design', label: 'UI/UX Design' }
        ]},
        { name: 'duration', type: 'number', label: 'Duration (weeks)', required: true },
        { name: 'isCertified', type: 'checkbox', label: 'Issue certificate upon completion' }
      ]
    },
    features: {
      search: true,
      filter: true,
      dragDrop: true,
      bulkOperations: true,
      viewToggle: true,
      fullscreen: true,
      undo: true
    },
    onSave: (data) => {
      setResult(data);
      console.log('Program Created:', data);
    },
    onCancel: () => {
      console.log('Program creation cancelled');
    }
  };

  return (
    <div>
      <h2>Program Creation Example</h2>
      {result ? (
        <div className="bg-green-50 p-4 rounded-lg">
          <h3>Program Created Successfully!</h3>
          <p><strong>Name:</strong> {result.generalInfo.programName}</p>
          <p><strong>Category:</strong> {result.generalInfo.category}</p>
          <p><strong>Selected Courses:</strong> {result.selectedItems.length}</p>
          <p><strong>Total Credits:</strong> {result.selectedItems.reduce((sum, c) => sum + c.Marks, 0)}</p>
          <p><strong>Courses:</strong> {result.selectedItems.map(c => c.title).join(', ')}</p>
        </div>
      ) : (
        <SelectWizard {...config} />
      )}
    </div>
  );
};

// =================== EXAMPLE 3: QUESTION SELECTION (TestCreateWizard Replacement) ===================

export const QuestionSelectionExample: React.FC = () => {
  const [result, setResult] = useState<SelectWizardResult<typeof sampleQuestions[0]> | null>(null);

  const config: SelectWizardProps<typeof sampleQuestions[0]> = {
    availableData: sampleQuestions,
    displayConfig: {
      itemKeyField: 'id',
      displayFields: [
        { key: 'Question', label: 'Question', type: 'text' },
        { key: 'Question_Type', label: 'Type', type: 'badge' },
        { key: 'Difficulty', label: 'Difficulty', type: 'badge' },
        { key: 'Category', label: 'Category', type: 'text' },
        { key: 'Marks', label: 'Marks', type: 'number' }
      ],
      searchFields: ['Question', 'Category', 'Question_Type'],
      badges: [
        { field: 'Question_Type', colorMap: { 'MCQ': 'blue', 'Descriptive': 'green', 'True/False': 'yellow' } },
        { field: 'Difficulty', colorMap: { 'Easy': 'green', 'Medium': 'yellow', 'Hard': 'red' } }
      ]
    },
    generalInfoConfig: {
      title: 'Create Test',
      subtitle: 'Select questions for your test',
      showCounter: true,
      fields: [
        { name: 'testName', type: 'text', label: 'Test Name', required: true, placeholder: 'Enter test name' },
        { name: 'examPattern', type: 'select', label: 'Exam Pattern', required: true, options: [
          { value: 'general', label: 'General Pattern' },
          { value: 'jee', label: 'JEE Pattern' },
          { value: 'neet', label: 'NEET Pattern' }
        ]},
        { name: 'duration', type: 'number', label: 'Duration (minutes)', required: true },
        { name: 'totalQuestions', type: 'number', label: 'Total Questions', required: true },
        { name: 'isSectionRequired', type: 'checkbox', label: 'Is Section Required' },
        { name: 'isCurrentAffair', type: 'checkbox', label: 'Include Current Affairs' }
      ]
    },
    features: {
      search: true,
      filter: true,
      dragDrop: true,
      bulkOperations: true,
      viewToggle: true,
      fullscreen: true,
      undo: true
    },
    onSave: (data) => {
      setResult(data);
      console.log('Test Created:', data);
    },
    onCancel: () => {
      console.log('Test creation cancelled');
    }
  };

  return (
    <div>
      <h2>Question Selection Example (TestCreateWizard Replacement)</h2>
      {result ? (
        <div className="bg-green-50 p-4 rounded-lg">
          <h3>Test Created Successfully!</h3>
          <p><strong>Name:</strong> {result.generalInfo.testName}</p>
          <p><strong>Pattern:</strong> {result.generalInfo.examPattern}</p>
          <p><strong>Duration:</strong> {result.generalInfo.duration} minutes</p>
          <p><strong>Selected Questions:</strong> {result.selectedItems.length}</p>
          <p><strong>Total Marks:</strong> {result.selectedItems.reduce((sum, q) => sum + q.Marks, 0)}</p>
        </div>
      ) : (
        <SelectWizard {...config} />
      )}
    </div>
  );
};

// =================== EXAMPLE 4: MINIMAL CONFIGURATION ===================

export const MinimalExample: React.FC = () => {
  const simpleData = [
    { id: 1, name: 'Item 1', description: 'First item' },
    { id: 2, name: 'Item 2', description: 'Second item' },
    { id: 3, name: 'Item 3', description: 'Third item' }
  ];

  const config: SelectWizardProps<typeof simpleData[0]> = {
    availableData: simpleData,
    displayConfig: {
      itemKeyField: 'id',
      displayFields: [
        { key: 'name', label: 'Name', type: 'text' },
        { key: 'description', label: 'Description', type: 'text' }
      ],
      searchFields: ['name', 'description']
    },
    generalInfoConfig: {
      title: 'Simple Selection',
      fields: [
        { name: 'title', type: 'text', label: 'Title', required: true }
      ]
    },
    onSave: (data) => {
      console.log('Simple selection:', data);
      alert(`Selected: ${data.selectedItems.map(item => item.name).join(', ')}`);
    }
  };

  return (
    <div>
      <h2>Minimal Configuration Example</h2>
      <SelectWizard {...config} />
    </div>
  );
};

// =================== MAIN COMPONENT ===================

const SelectWizardExamples: React.FC = () => {
  const [activeExample, setActiveExample] = useState<string>('testSeries');

  const examples = {
    testSeries: { component: TestSeriesCreationExample, title: 'Test Series Creation' },
    program: { component: ProgramCreationExample, title: 'Program Creation' },
    questions: { component: QuestionSelectionExample, title: 'Question Selection' },
    minimal: { component: MinimalExample, title: 'Minimal Example' }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">SelectWizard Usage Examples</h1>
      
      <div className="mb-6">
        <div className="flex gap-2">
          {Object.entries(examples).map(([key, example]) => (
            <button
              key={key}
              onClick={() => setActiveExample(key)}
              className={`px-4 py-2 rounded-lg border ${
                activeExample === key
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {example.title}
            </button>
          ))}
        </div>
      </div>

      <div className="border rounded-lg p-6 bg-white">
        {React.createElement(examples[activeExample as keyof typeof examples].component)}
      </div>
    </div>
  );
};

export default SelectWizardExamples;
