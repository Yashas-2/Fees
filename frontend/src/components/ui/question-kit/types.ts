// ==============================================
// INTERACTIVE QUESTION KIT - COMMON INTERFACES
// Shared TypeScript interfaces for all question types
// ==============================================

// Base Question Interface
export interface BaseQuestion {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  points?: number;
  timeLimit?: number; // in seconds
  required?: boolean;
  tags?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
  category?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Question Types Enum
export type QuestionType = 
  | 'mcq'
  | 'statement-mcq'
  | 'true-false'
  | 'fill-blanks'
  | 'descriptive'
  | 'drag-drop-text'
  | 'drag-drop-images'
  | 'match-following'
  | 'sequence-order'
  | 'star-rating'
  | 'slider-scale'
  | 'likert-scale'
  | 'emoji-feedback'
  | 'image-hotspot'
  | 'coding'
  | 'flashcard'
  | 'memory-game'
  | 'live-poll'
  | 'card-matching'
  | 'audio-question'
  | 'video-question'
  | 'media-upload';

// Media Interface
export interface QuestionMedia {
  id: string;
  type: 'image' | 'video' | 'audio' | 'document';
  url: string;
  alt?: string;
  caption?: string;
  thumbnail?: string;
  duration?: number; // for video/audio in seconds
  size?: number; // file size in bytes
  mimeType?: string;
}

// Common Props for All Question Components
export interface BaseQuestionProps {
  id: string;
  question: string;
  subtitle?: string;
  media?: QuestionMedia[];
  hint?: string;
  showHint?: boolean;
  explanation?: string;
  darkMode?: boolean;
  disabled?: boolean;
  isAnswered?: boolean;
  showCorrectAnswer?: boolean;
  onAnswerChange?: (answer: any) => void;
  onAnswerSubmit?: (answer: any, isCorrect: boolean) => void;
  onHintRequest?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

// Answer Interfaces
export interface BaseAnswer {
  questionId: string;
  userId?: string;
  submittedAt: Date;
  timeSpent?: number; // in seconds
  attempts?: number;
  isCorrect?: boolean;
  score?: number;
  feedback?: string;
}

// Drag & Drop Interfaces
export interface DragDropItem {
  id: string;
  content: string;
  type?: 'text' | 'image' | 'html';
  imageUrl?: string;
  category?: string;
  data?: any;
}

export interface DropZone {
  id: string;
  label: string;
  acceptedItems?: string[]; // item IDs or categories
  maxItems?: number;
  isCorrect?: boolean;
}

export interface DragDropAnswer extends BaseAnswer {
  placements: {
    itemId: string;
    zoneId: string;
    position?: number;
  }[];
}

// Rating & Scale Interfaces
export interface RatingAnswer extends BaseAnswer {
  rating: number;
  maxRating: number;
  comment?: string;
}

export interface ScaleAnswer extends BaseAnswer {
  value: number;
  minValue: number;
  maxValue: number;
  label?: string;
}

// Matching Interfaces
export interface MatchingPair {
  id: string;
  leftItem: {
    id: string;
    content: string;
    type?: 'text' | 'image';
    imageUrl?: string;
  };
  rightItem: {
    id: string;
    content: string;
    type?: 'text' | 'image';
    imageUrl?: string;
  };
}

export interface MatchingAnswer extends BaseAnswer {
  matches: {
    leftId: string;
    rightId: string;
  }[];
}

// Sequence/Ordering Interfaces
export interface SequenceItem {
  id: string;
  content: string;
  correctPosition: number;
  type?: 'text' | 'image';
  imageUrl?: string;
}

export interface SequenceAnswer extends BaseAnswer {
  sequence: string[]; // array of item IDs in order
}

// Hotspot Interfaces
export interface ImageHotspot {
  id: string;
  x: number; // percentage from left
  y: number; // percentage from top
  width?: number;
  height?: number;
  shape?: 'circle' | 'rectangle' | 'polygon';
  label?: string;
  feedback?: string;
  isCorrect?: boolean;
}

export interface HotspotAnswer extends BaseAnswer {
  clickedHotspots: string[]; // hotspot IDs
  clickPositions?: { x: number; y: number }[];
}

// Coding Question Interfaces
export interface CodingQuestion extends BaseQuestion {
  language: 'javascript' | 'python' | 'java' | 'cpp' | 'html' | 'css' | 'sql';
  starterCode?: string;
  solution?: string;
  testCases?: TestCase[];
  allowedLibraries?: string[];
  timeLimit?: number;
}

export interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
  isHidden?: boolean;
  weight?: number;
}

export interface CodingAnswer extends BaseAnswer {
  code: string;
  language: string;
  testResults?: TestResult[];
  compilationError?: string;
  executionTime?: number;
}

export interface TestResult {
  testCaseId: string;
  passed: boolean;
  actualOutput?: string;
  executionTime?: number;
  error?: string;
}

// Flashcard Interfaces
export interface FlashcardSide {
  id: string;
  content: string;
  type: 'text' | 'image' | 'html';
  imageUrl?: string;
  audioUrl?: string;
}

export interface FlashcardQuestion extends BaseQuestion {
  frontSide: FlashcardSide;
  backSide: FlashcardSide;
  cardDifficulty?: 1 | 2 | 3 | 4 | 5; // Renamed to avoid conflict
}

export interface FlashcardAnswer extends BaseAnswer {
  confidence: 1 | 2 | 3 | 4 | 5; // How confident the user felt
  viewTime: number; // Time spent viewing in seconds
  flipped: boolean; // Whether they flipped to see the answer
}

// Memory Game Interfaces
export interface MemoryCard {
  id: string;
  pairId: string;
  content: string;
  type: 'text' | 'image';
  imageUrl?: string;
  position: number;
}

export interface MemoryGameAnswer extends BaseAnswer {
  moves: number;
  timeToComplete: number;
  matchSequence: string[]; // order of pairs matched
}

// Live Poll Interfaces
export interface PollOption {
  id: string;
  text: string;
  imageUrl?: string;
  votes?: number;
  percentage?: number;
}

export interface LivePollQuestion extends BaseQuestion {
  options: PollOption[];
  allowMultiple?: boolean;
  isAnonymous?: boolean;
  showResults?: 'never' | 'after-vote' | 'live';
  endTime?: Date;
}

export interface PollAnswer extends BaseAnswer {
  selectedOptions: string[]; // option IDs
  isAnonymous: boolean;
}

// Media Question Interfaces  
export interface MediaQuestion extends BaseQuestion {
  mediaUrl: string;
  mediaType: 'audio' | 'video';
  transcript?: string;
  chapters?: MediaChapter[];
  questions?: MediaTimeQuestion[]; // Questions at specific timestamps
}

export interface MediaChapter {
  id: string;
  title: string;
  startTime: number; // in seconds
  endTime: number;
}

export interface MediaTimeQuestion {
  id: string;
  timestamp: number; // in seconds
  question: string;
  type: 'mcq' | 'true-false' | 'short-answer';
  options?: string[];
  correctAnswer: any;
}

export interface MediaAnswer extends BaseAnswer {
  watchTime: number; // total time watched in seconds
  interactions: MediaInteraction[];
  timeQuestionAnswers?: { [questionId: string]: any };
}

export interface MediaInteraction {
  timestamp: number;
  action: 'play' | 'pause' | 'seek' | 'speed-change' | 'fullscreen';
  value?: any;
}

// Component State Interfaces
export interface QuestionState {
  isLoading: boolean;
  isAnswered: boolean;
  showHint: boolean;
  showExplanation: boolean;
  userAnswer: any;
  isCorrect?: boolean;
  score?: number;
  feedback?: string;
  timeSpent: number;
  attempts: number;
}

// Validation Interfaces
export interface ValidationRule {
  type: 'required' | 'minLength' | 'maxLength' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any) => boolean;
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings?: string[];
}

// Analytics Interfaces
export interface QuestionAnalytics {
  questionId: string;
  totalAttempts: number;
  correctAnswers: number;
  averageTime: number;
  difficultyRating: number;
  commonMistakes: string[];
  improvementSuggestions: string[];
}

// Instructor Interfaces
export interface InstructorQuestionProps extends BaseQuestionProps {
  showStudentAnswers?: boolean;
  studentAnswers?: BaseAnswer[];
  analytics?: QuestionAnalytics;
  gradeMode?: boolean;
  onGradeAnswer?: (answerId: string, score: number, feedback: string) => void;
}

// Theme Interface
export interface QuestionTheme {
  primaryColor: string;
  successColor: string;
  errorColor: string;
  warningColor: string;
  backgroundColor: string;
  textColor: string;
  borderRadius: string;
  fontFamily: string;
  isDark: boolean;
}

// Note: All interfaces are already exported individually above