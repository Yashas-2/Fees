// ==============================================
// INTERACTIVE QUESTION KIT - MAIN EXPORT
// Easy import for all question kit components
// ==============================================

// Type Exports
export type {
  BaseQuestion,
  BaseQuestionProps,
  BaseAnswer,
  QuestionType,
  QuestionMedia,
  DragDropItem,
  DropZone,
  DragDropAnswer,
  RatingAnswer,
  ScaleAnswer,
  MatchingPair,
  MatchingAnswer,
  SequenceItem,
  SequenceAnswer,
  ImageHotspot,
  HotspotAnswer,
  CodingQuestion,
  TestCase,
  CodingAnswer,
  TestResult,
  FlashcardSide,
  FlashcardQuestion,
  FlashcardAnswer,
  MemoryCard,
  MemoryGameAnswer,
  PollOption,
  LivePollQuestion,
  PollAnswer,
  MediaQuestion,
  MediaChapter,
  MediaTimeQuestion,
  MediaAnswer,
  MediaInteraction,
  QuestionState,
  ValidationRule,
  ValidationResult,
  QuestionAnalytics,
  InstructorQuestionProps,
  QuestionTheme
} from './types';

// Component Exports
export {
  QuestionWrapper,
  QuestionText,
  MediaComponent,
  FeedbackPanel,
  Hint,
  DraggableItem,
  DropZone as DropZoneComponent,
  InteractiveButton,
  InstructorPanel,
  ProgressIndicator,
  LoadingSpinner,
  Timer
} from './components';

// Utility functions available - import directly from './utils'

// Constants
export const QUESTION_KIT_VERSION = '1.0.0';

export const DEFAULT_THEME = {
  primaryColor: '#3b82f6',
  successColor: '#10b981',
  errorColor: '#ef4444',
  warningColor: '#f59e0b',
  backgroundColor: '#ffffff',
  textColor: '#111827',
  borderRadius: '0.375rem',
  fontFamily: 'Roboto, sans-serif',
  isDark: false
};

export const ANIMATION_DURATIONS = {
  fast: 200,
  normal: 300,
  slow: 500,
  celebration: 1000
} as const;