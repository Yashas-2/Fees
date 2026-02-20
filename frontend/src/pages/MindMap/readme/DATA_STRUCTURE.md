# MindMap Data Structure Specification

## 📊 Core Data Models

### 1. Mind Map Entity
```typescript
interface MindMap {
  id: string;                    // Unique identifier (UUID)
  title: string;                 // Mind map title
  description?: string;          // Optional description
  userId: string;                // Owner user ID
  organizationId?: string;       // Optional organization ID
  isPublic: boolean;            // Public/private visibility
  isTemplate: boolean;          // Template flag
  version: number;              // Version number
  createdAt: Date;              // Creation timestamp
  updatedAt: Date;              // Last update timestamp
  lastAccessedAt: Date;         // Last access timestamp
  tags: string[];               // Searchable tags
  category: string;             // Mind map category
  settings: MindMapSettings;    // Configuration settings
  rootNodeId: string;           // Root node reference
  metadata: MindMapMetadata;    // Additional metadata
  permissions: Permission[];    // Access permissions
  analytics: AnalyticsData;     // Usage analytics
}

interface MindMapSettings {
  layout: LayoutType;           // Layout algorithm
  theme: string;                // Visual theme
  showMiniMap: boolean;         // Minimap visibility
  autoSave: boolean;            // Auto-save enabled
  autoLayout: boolean;          // Auto-layout enabled
  collaborationMode: CollaborationMode;
  canvasSettings: CanvasSettings;
  nodeDefaults: NodeDefaults;
  connectionDefaults: ConnectionDefaults;
}

interface MindMapMetadata {
  nodeCount: number;            // Total nodes
  maxDepth: number;             // Maximum depth
  fileSize: number;             // Estimated size in bytes
  exportCount: number;          // Export history count
  shareCount: number;           // Share count
  viewCount: number;            // View count
  editCount: number;            // Edit count
  lastBackup?: Date;            // Last backup date
  checksum: string;             // Data integrity hash
}

type LayoutType = 'radial' | 'tree' | 'organic' | 'hierarchical' | 'force-directed';
type CollaborationMode = 'private' | 'shared' | 'public' | 'organization';
```

### 2. Node Entity
```typescript
interface Node {
  id: string;                   // Unique identifier
  mindMapId: string;            // Parent mind map ID
  parentId?: string;            // Parent node ID (null for root)
  position: Position;           // Canvas position
  level: number;                // Hierarchy level (0 = root)
  order: number;                // Sibling order
  content: NodeContent;         // Node content data
  style: NodeStyle;             // Visual styling
  children: string[];           // Child node IDs
  connections: Connection[];    // Outgoing connections
  metadata: NodeMetadata;       // Additional metadata
  permissions: NodePermission[]; // Node-specific permissions
  createdAt: Date;              // Creation timestamp
  updatedAt: Date;              // Last update timestamp
  createdBy: string;            // Creator user ID
  lastEditedBy: string;         // Last editor user ID
}

interface Position {
  x: number;                    // X coordinate
  y: number;                    // Y coordinate
  z?: number;                   // Z-index for layering
}

interface NodeContent {
  title: string;                // Main node text
  description?: string;         // Detailed description
  notes?: string;               // Additional notes
  tags: string[];               // Node tags
  attachments: Attachment[];    // File attachments
  links: ExternalLink[];        // External links
  media: MediaItem[];           // Images, videos, audio
  progress?: ProgressStatus;    // Learning progress
  priority?: Priority;          // Priority level
  dueDate?: Date;              // Optional due date
  status?: NodeStatus;          // Node status
  customFields: CustomField[];  // User-defined fields
}

interface NodeStyle {
  backgroundColor: string;      // Background color
  borderColor: string;          // Border color
  textColor: string;            // Text color
  borderWidth: number;          // Border thickness
  borderRadius: number;         // Corner radius
  fontSize: number;             // Font size
  fontWeight: FontWeight;       // Font weight
  width?: number;               // Custom width
  height?: number;              // Custom height
  icon?: string;                // Icon identifier
  emoji?: string;               // Emoji character
  shape: NodeShape;             // Node shape
  shadow: ShadowStyle;          // Shadow properties
  animation?: AnimationType;    // Animation effect
}

interface NodeMetadata {
  viewCount: number;            // View count
  editCount: number;            // Edit count
  commentCount: number;         // Comments count
  wordCount: number;            // Content word count
  aiGenerated: boolean;         // AI-generated flag
  confidence?: number;          // AI confidence score
  quality?: number;             // Content quality score
  relevance?: number;           // Relevance score
  lastAiUpdate?: Date;          // Last AI modification
  aiActions: AIAction[];        // AI action history
}

type Priority = 'low' | 'medium' | 'high' | 'critical';
type NodeStatus = 'draft' | 'active' | 'completed' | 'archived' | 'deleted';
type FontWeight = 300 | 400 | 500 | 600 | 700;
type NodeShape = 'rectangle' | 'rounded' | 'circle' | 'diamond' | 'hexagon';
type AnimationType = 'none' | 'pulse' | 'glow' | 'bounce' | 'shake';
```

### 3. Connection Entity
```typescript
interface Connection {
  id: string;                   // Unique identifier
  sourceNodeId: string;         // Source node ID
  targetNodeId: string;         // Target node ID
  type: ConnectionType;         // Connection type
  style: ConnectionStyle;       // Visual styling
  label?: string;               // Optional label
  bidirectional: boolean;       // Two-way connection
  strength: number;             // Relationship strength (0-1)
  metadata: ConnectionMetadata; // Additional metadata
  createdAt: Date;              // Creation timestamp
  createdBy: string;            // Creator user ID
}

interface ConnectionStyle {
  strokeColor: string;          // Line color
  strokeWidth: number;          // Line thickness
  strokeDashArray?: string;     // Dash pattern
  opacity: number;              // Transparency
  animated: boolean;            // Animation enabled
  curve: CurveType;             // Curve type
  arrowStyle: ArrowStyle;       // Arrow styling
}

interface ConnectionMetadata {
  aiSuggested: boolean;         // AI-suggested connection
  confidence?: number;          // AI confidence
  userConfirmed: boolean;       // User confirmation
  relationshipType?: string;    // Semantic relationship
  weight: number;               // Connection weight
}

type ConnectionType = 'hierarchy' | 'association' | 'dependency' | 'reference' | 'custom';
type CurveType = 'straight' | 'bezier' | 'arc' | 'orthogonal';
type ArrowStyle = 'none' | 'simple' | 'filled' | 'diamond' | 'circle';
```

### 4. Collaboration Entities
```typescript
interface Permission {
  id: string;                   // Permission ID
  userId?: string;              // User ID (null for public)
  email?: string;               // Email for invitations
  role: Role;                   // Access role
  grantedBy: string;            // Who granted permission
  grantedAt: Date;              // When granted
  expiresAt?: Date;             // Optional expiration
  accepted: boolean;            // Invitation accepted
  lastAccessed?: Date;          // Last access time
}

interface Comment {
  id: string;                   // Comment ID
  nodeId: string;               // Target node ID
  userId: string;               // Commenter user ID
  content: string;              // Comment text
  parentId?: string;            // Parent comment (for threading)
  mentions: string[];           // Mentioned user IDs
  reactions: Reaction[];        // Comment reactions
  resolved: boolean;            // Resolution status
  createdAt: Date;              // Creation timestamp
  updatedAt?: Date;             // Update timestamp
  editHistory: CommentEdit[];   // Edit history
}

interface Reaction {
  userId: string;               // User who reacted
  type: ReactionType;           // Reaction type
  createdAt: Date;              // Reaction timestamp
}

interface Version {
  id: string;                   // Version ID
  mindMapId: string;            // Mind map ID
  versionNumber: number;        // Version number
  title: string;                // Version title
  description?: string;         // Version description
  snapshot: MindMapSnapshot;    // Complete data snapshot
  changes: Change[];            // List of changes
  createdBy: string;            // Creator user ID
  createdAt: Date;              // Creation timestamp
  tags: string[];               // Version tags
  isAutoSave: boolean;          // Auto-save flag
}

type Role = 'owner' | 'admin' | 'editor' | 'commenter' | 'viewer';
type ReactionType = 'like' | 'love' | 'laugh' | 'wow' | 'sad' | 'angry';
```

### 5. AI Integration Entities
```typescript
interface AIAction {
  id: string;                   // Action ID
  type: AIActionType;           // Action type
  nodeId?: string;              // Target node ID
  prompt: string;               // User prompt
  response: string;             // AI response
  confidence: number;           // Confidence score
  accepted: boolean;            // User acceptance
  feedback?: AIFeedback;        // User feedback
  createdAt: Date;              // Action timestamp
  processingTime: number;       // Processing duration (ms)
  modelUsed: string;            // AI model identifier
}

interface AIFeedback {
  rating: number;               // User rating (1-5)
  helpful: boolean;             // Helpful flag
  comments?: string;            // User comments
  suggestions?: string;         // User suggestions
}

interface AITemplate {
  id: string;                   // Template ID
  name: string;                 // Template name
  description: string;          // Template description
  category: string;             // Template category
  structure: NodeStructure[];   // Node structure definition
  defaultContent: ContentMap;   // Default content mapping
  aiPrompts: PromptMap;         // AI prompt templates
  popularity: number;           // Usage popularity
  createdBy: string;            // Creator user ID
  isPublic: boolean;            // Public availability
}

type AIActionType = 'generate_branch' | 'summarize' | 'expand' | 'suggest_connections' | 
                   'create_quiz' | 'create_flashcards' | 'explain_simple' | 'auto_layout';
```

### 6. Export/Import Entities
```typescript
interface ExportJob {
  id: string;                   // Job ID
  mindMapId: string;            // Source mind map ID
  format: ExportFormat;         // Export format
  options: ExportOptions;       // Export options
  status: JobStatus;            // Job status
  progress: number;             // Progress percentage
  downloadUrl?: string;         // Download URL
  error?: string;               // Error message
  createdBy: string;            // Creator user ID
  createdAt: Date;              // Creation timestamp
  completedAt?: Date;           // Completion timestamp
  expiresAt: Date;              // URL expiration
}

interface ImportJob {
  id: string;                   // Job ID
  filename: string;             // Original filename
  format: ImportFormat;         // Source format
  status: JobStatus;            // Job status
  progress: number;             // Progress percentage
  mindMapId?: string;           // Created mind map ID
  mapping: FieldMapping[];      // Field mappings
  validation: ValidationResult[]; // Validation results
  errors: ImportError[];        // Import errors
  createdBy: string;            // Creator user ID
  createdAt: Date;              // Creation timestamp
}

type ExportFormat = 'pdf' | 'png' | 'svg' | 'docx' | 'json' | 'csv' | 'html';
type ImportFormat = 'json' | 'csv' | 'txt' | 'docx' | 'xlsx' | 'opml';
type JobStatus = 'pending' | 'processing' | 'completed' | 'failed' | 'cancelled';
```

### 7. Analytics & Usage Entities
```typescript
interface AnalyticsData {
  mindMapId: string;            // Mind map ID
  totalViews: number;           // Total view count
  uniqueViewers: number;        // Unique viewer count
  totalEdits: number;           // Total edit count
  totalCollaborators: number;   // Collaborator count
  avgSessionDuration: number;   // Average session duration
  lastActivity: Date;           // Last activity timestamp
  heatmapData: HeatmapPoint[];  // Interaction heatmap
  timeSeriesData: TimeSeriesPoint[]; // Usage over time
  nodeStatistics: NodeStatistics; // Node-level analytics
  userActivity: UserActivitySummary[]; // Per-user activity
}

interface HeatmapPoint {
  x: number;                    // X coordinate
  y: number;                    // Y coordinate
  intensity: number;            // Interaction intensity
  type: InteractionType;        // Interaction type
}

interface NodeStatistics {
  mostViewed: string[];         // Most viewed node IDs
  mostEdited: string[];         // Most edited node IDs
  leastEngaged: string[];       // Least engaged node IDs
  orphanNodes: string[];        // Unconnected nodes
  hubNodes: string[];           // Highly connected nodes
  avgDepth: number;             // Average node depth
  maxBranching: number;         // Maximum branching factor
}

type InteractionType = 'view' | 'edit' | 'select' | 'drag' | 'zoom' | 'pan';
```

## 🗄️ Database Schema Design

### Primary Tables
```sql
-- Mind Maps
CREATE TABLE mind_maps (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  user_id UUID NOT NULL REFERENCES users(id),
  organization_id UUID REFERENCES organizations(id),
  is_public BOOLEAN DEFAULT false,
  is_template BOOLEAN DEFAULT false,
  version INTEGER DEFAULT 1,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  settings JSONB NOT NULL DEFAULT '{}',
  metadata JSONB NOT NULL DEFAULT '{}',
  root_node_id UUID
);

-- Nodes
CREATE TABLE nodes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mind_map_id UUID NOT NULL REFERENCES mind_maps(id) ON DELETE CASCADE,
  parent_id UUID REFERENCES nodes(id) ON DELETE CASCADE,
  position JSONB NOT NULL,
  level INTEGER NOT NULL DEFAULT 0,
  order_index INTEGER NOT NULL DEFAULT 0,
  content JSONB NOT NULL DEFAULT '{}',
  style JSONB NOT NULL DEFAULT '{}',
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  created_by UUID NOT NULL REFERENCES users(id),
  last_edited_by UUID NOT NULL REFERENCES users(id)
);

-- Connections
CREATE TABLE connections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_node_id UUID NOT NULL REFERENCES nodes(id) ON DELETE CASCADE,
  target_node_id UUID NOT NULL REFERENCES nodes(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL DEFAULT 'association',
  style JSONB NOT NULL DEFAULT '{}',
  label VARCHAR(255),
  bidirectional BOOLEAN DEFAULT false,
  strength DECIMAL(3,2) DEFAULT 1.0,
  metadata JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMP DEFAULT NOW(),
  created_by UUID NOT NULL REFERENCES users(id)
);
```

### Indexes for Performance
```sql
-- Mind Maps indexes
CREATE INDEX idx_mind_maps_user_id ON mind_maps(user_id);
CREATE INDEX idx_mind_maps_organization_id ON mind_maps(organization_id);
CREATE INDEX idx_mind_maps_public ON mind_maps(is_public) WHERE is_public = true;
CREATE INDEX idx_mind_maps_updated_at ON mind_maps(updated_at DESC);

-- Nodes indexes
CREATE INDEX idx_nodes_mind_map_id ON nodes(mind_map_id);
CREATE INDEX idx_nodes_parent_id ON nodes(parent_id);
CREATE INDEX idx_nodes_level ON nodes(level);
CREATE INDEX idx_nodes_updated_at ON nodes(updated_at DESC);

-- Connections indexes
CREATE INDEX idx_connections_source_node ON connections(source_node_id);
CREATE INDEX idx_connections_target_node ON connections(target_node_id);
CREATE INDEX idx_connections_type ON connections(type);
```

## 📡 API Endpoints Design

### REST API Structure
```typescript
// Mind Map endpoints
GET    /api/mindmaps                    // List user's mind maps
POST   /api/mindmaps                    // Create new mind map
GET    /api/mindmaps/:id                // Get mind map details
PUT    /api/mindmaps/:id                // Update mind map
DELETE /api/mindmaps/:id                // Delete mind map
POST   /api/mindmaps/:id/duplicate      // Duplicate mind map
POST   /api/mindmaps/:id/share          // Share mind map

// Node endpoints
GET    /api/mindmaps/:id/nodes          // Get all nodes
POST   /api/mindmaps/:id/nodes          // Create new node
PUT    /api/nodes/:id                   // Update node
DELETE /api/nodes/:id                   // Delete node
POST   /api/nodes/:id/children          // Add child node
PUT    /api/nodes/:id/position          // Update position

// Connection endpoints
GET    /api/mindmaps/:id/connections    // Get all connections
POST   /api/connections                 // Create connection
PUT    /api/connections/:id             // Update connection
DELETE /api/connections/:id             // Delete connection

// Collaboration endpoints
GET    /api/mindmaps/:id/permissions    // Get permissions
POST   /api/mindmaps/:id/permissions    // Add permission
PUT    /api/permissions/:id             // Update permission
DELETE /api/permissions/:id             // Remove permission

// AI endpoints
POST   /api/ai/generate-branch          // Generate branch from prompt
POST   /api/ai/summarize                // Summarize content
POST   /api/ai/suggest-connections      // Suggest connections
POST   /api/ai/auto-layout              // Auto-arrange layout

// Export/Import endpoints
POST   /api/mindmaps/:id/export         // Start export job
GET    /api/exports/:jobId              // Get export status
POST   /api/import                      // Start import job
GET    /api/imports/:jobId              // Get import status
```

### WebSocket Events for Real-time Collaboration
```typescript
// Client to Server events
'join-mindmap'          // Join mind map session
'leave-mindmap'         // Leave mind map session
'node-update'           // Update node content
'node-move'             // Move node position
'node-create'           // Create new node
'node-delete'           // Delete node
'connection-create'     // Create connection
'connection-delete'     // Delete connection
'cursor-move'           // Cursor position update
'selection-change'      // Selection update

// Server to Client events
'user-joined'           // User joined session
'user-left'             // User left session
'node-updated'          // Node was updated
'node-moved'            // Node was moved
'node-created'          // Node was created
'node-deleted'          // Node was deleted
'connection-created'    // Connection was created
'connection-deleted'    // Connection was deleted
'cursor-update'         // Other user cursor update
'conflict-detected'     // Edit conflict detected
'sync-complete'         // Synchronization complete
```

## 🔧 State Management Design

### Zustand Store Structure
```typescript
interface MindMapStore {
  // Current mind map data
  currentMindMap: MindMap | null;
  nodes: Map<string, Node>;
  connections: Map<string, Connection>;
  
  // UI state
  selectedNodes: Set<string>;
  hoveredNode: string | null;
  editingNode: string | null;
  viewport: Viewport;
  canvasSettings: CanvasSettings;
  
  // Collaboration state
  collaborators: Map<string, Collaborator>;
  comments: Map<string, Comment[]>;
  
  // Loading and error states
  loading: boolean;
  error: string | null;
  saving: boolean;
  
  // Actions
  loadMindMap: (id: string) => Promise<void>;
  createNode: (parentId?: string) => Promise<Node>;
  updateNode: (id: string, updates: Partial<Node>) => Promise<void>;
  deleteNode: (id: string) => Promise<void>;
  moveNode: (id: string, position: Position) => Promise<void>;
  selectNodes: (nodeIds: string[]) => void;
  createConnection: (sourceId: string, targetId: string) => Promise<void>;
  deleteConnection: (id: string) => Promise<void>;
  setViewport: (viewport: Viewport) => void;
  undo: () => void;
  redo: () => void;
}
```

### Local Storage Schema
```typescript
interface LocalMindMapData {
  mindMapId: string;
  lastSaved: Date;
  autoSaveData: {
    nodes: Node[];
    connections: Connection[];
    settings: MindMapSettings;
  };
  userPreferences: {
    theme: string;
    canvasSettings: CanvasSettings;
    keyboardShortcuts: KeyboardShortcuts;
  };
  draftChanges: Change[];
  offlineQueue: OfflineAction[];
}
```

## 🔄 Data Flow Architecture

### Component Data Flow
```
User Interaction
      ↓
Component Event Handler
      ↓
Zustand Store Action
      ↓
API Service Call
      ↓
Database Operation
      ↓
WebSocket Broadcast
      ↓
Store State Update
      ↓
Component Re-render
```

### Real-time Collaboration Flow
```
User A Makes Change
      ↓
Local State Update (Optimistic)
      ↓
WebSocket Send to Server
      ↓
Server Validates & Broadcasts
      ↓
User B Receives Update
      ↓
Conflict Resolution (if needed)
      ↓
State Synchronization
      ↓
UI Update
```

---

*Data Structure Specification v1.0*
*Database: PostgreSQL with JSONB support*
*Real-time: WebSocket with Socket.io*
*State Management: Zustand with persistence*
