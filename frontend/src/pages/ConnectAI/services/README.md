# ConnectAI Services

This directory contains all services related to the ConnectAI functionality. The services are organized into logical modules:

## Directory Structure

```
client/pages/ConnectAI/
├── services/
│   ├── index.ts                    # Main export file for all services
│   ├── speech/                     # Speech-related services
│   │   ├── speechRecognitionService.ts  # Speech-to-text functionality
│   │   └── textToSpeechService.ts       # Text-to-speech functionality
│   └── ai/                         # AI/LLM related services
│       └── llmService.ts           # Language model integration
└── types/
    ├── index.ts                    # Main export file for all types
    ├── chatTypes.ts               # Chat, speech, and conversation types
    └── audioSettingsTypes.ts     # Audio configuration types
```

## Services Overview

### Types (`../types/`)

#### chatTypes.ts
- **Purpose**: Core types for chat, speech, and AI interactions
- **Features**:
  - Message types and interfaces
  - Speech recognition configurations
  - User speech states and conversation context
  - AI participant interfaces
- **Usage**: Import from `../types/chatTypes`

#### audioSettingsTypes.ts
- **Purpose**: Audio configuration and settings types
- **Features**:
  - Voice option interfaces
  - Audio settings configurations
  - Default settings and test phrases
  - Language mappings
- **Usage**: Import from `../types/audioSettingsTypes`

### Speech Services (`./speech/`)

#### SpeechRecognitionService
- **Purpose**: Handles speech-to-text conversion using Web Speech API
- **Features**: 
  - Multi-user speech recognition
  - Real-time transcription
  - Browser compatibility checking
  - Detailed error handling
- **Usage**: Import from `./services/speech/speechRecognitionService`

#### TextToSpeechService
- **Purpose**: Handles text-to-speech synthesis
- **Features**:
  - Voice configuration and selection
  - Emotion-based speech adjustments
  - Audio settings integration
  - Long text chunking
- **Usage**: Import from `./services/speech/textToSpeechService`

### AI Services (`./ai/`)

#### LLMService
- **Purpose**: Language model integration for AI responses
- **Features**:
  - Mock and real API support
  - Conversation context management
  - Response confidence scoring
  - Processing status tracking
- **Usage**: Import from `./services/ai/llmService`

## Import Patterns

### Individual Service Import
```typescript
import { speechRecognitionService } from './services/speech/speechRecognitionService';
import { textToSpeechService } from './services/speech/textToSpeechService';
import { llmService } from './services/ai/llmService';
```

### Centralized Import (Recommended)
```typescript
import { 
  speechRecognitionService, 
  textToSpeechService, 
  llmService 
} from './services';

// Types can be imported from the centralized index
import { 
  ChatMessage,
  AudioSettings,
  SpeechToTextResult 
} from './types';
```

## Why This Structure?

1. **Logical Organization**: Services and types are grouped by functionality within ConnectAI
2. **ConnectAI Scope**: All functionality is contained within the ConnectAI module
3. **Easy Maintenance**: Related services and types are co-located
4. **Clear Dependencies**: Import paths clearly show the domain and relationship
5. **Scalability**: New service categories and types can be easily added
6. **Type Safety**: All ConnectAI types are properly isolated and contained

## Migration Notes

Services and types were moved from the global `client/services/` and `client/types/` directories to maintain better module boundaries and keep ConnectAI functionality self-contained. All import paths have been updated accordingly:

- `@/types/chatTypes` → `../types/chatTypes` (relative to ConnectAI components)
- `@/types/audioSettingsTypes` → `../types/audioSettingsTypes` (relative to ConnectAI components)
- `@/services/speech/*` → `../services/speech/*` (relative to ConnectAI components)
- `@/services/ai/*` → `../services/ai/*` (relative to ConnectAI components)

## Adding New Services

When adding new services to ConnectAI:

1. Create the appropriate subdirectory if needed (e.g., `./video/`, `./analysis/`)
2. Add the service file with clear documentation
3. Export from the category's index file (if applicable)
4. Add to the main `./services/index.ts` file
5. Update this README with the new service documentation

## Dependencies

Services may depend on:
- Global types from `@/types/`
- ConnectAI specific types
- Web APIs (Speech, MediaDevices, etc.)
- External AI APIs (OpenAI, etc.)

Keep dependencies minimal and well-documented.