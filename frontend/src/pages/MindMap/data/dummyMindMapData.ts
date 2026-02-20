import { Node, Edge } from '@xyflow/react';
import { MindMapNodeData, MindMapEdgeData } from '../stores/mindMapStore';

// Dummy mind map data for testing and demo purposes
export const dummyMindMapData = {
  nodes: [
    {
      id: 'root-1',
      type: 'mindmap',
      position: { x: 400, y: 300 },
      data: {
        label: 'Interactive Learning Platform',
        category: 'education' as const,
        description: 'Central hub for modern education technology',
        icon: '🎓',
        color: '#3B82F6',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'high' as const,
          tags: ['main', 'education', 'platform'],
          childNodes: ['ai-1', 'tech-1', 'method-1'],
        }
      } as MindMapNodeData
    },
    {
      id: 'ai-1',
      type: 'mindmap',
      position: { x: 150, y: 100 },
      data: {
        label: 'AI & Machine Learning',
        category: 'ai' as const,
        description: 'Artificial intelligence powered learning features',
        icon: '🤖',
        color: '#8B5CF6',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'high' as const,
          tags: ['ai', 'ml', 'automation'],
          parentNodes: ['root-1'],
          childNodes: ['ai-2', 'ai-3'],
        }
      } as MindMapNodeData
    },
    {
      id: 'ai-2',
      type: 'mindmap',
      position: { x: 50, y: -50 },
      data: {
        label: 'Personalized Learning Paths',
        category: 'ai' as const,
        description: 'AI-driven adaptive learning recommendations',
        icon: '🧠',
        color: '#8B5CF6',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'medium' as const,
          tags: ['personalization', 'adaptive', 'ai'],
          parentNodes: ['ai-1'],
        }
      } as MindMapNodeData
    },
    {
      id: 'ai-3',
      type: 'mindmap',
      position: { x: 250, y: -50 },
      data: {
        label: 'Intelligent Assessment',
        category: 'assessment' as const,
        description: 'Automated grading and feedback systems',
        icon: '📊',
        color: '#06B6D4',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'medium' as const,
          tags: ['assessment', 'grading', 'feedback'],
          parentNodes: ['ai-1'],
        }
      } as MindMapNodeData
    },
    {
      id: 'tech-1',
      type: 'mindmap',
      position: { x: 650, y: 100 },
      data: {
        label: 'Technology Stack',
        category: 'technology' as const,
        description: 'Core technologies powering the platform',
        icon: '💻',
        color: '#10B981',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'high' as const,
          tags: ['technology', 'stack', 'infrastructure'],
          parentNodes: ['root-1'],
          childNodes: ['tech-2', 'tech-3'],
        }
      } as MindMapNodeData
    },
    {
      id: 'tech-2',
      type: 'mindmap',
      position: { x: 550, y: -50 },
      data: {
        label: 'React & TypeScript',
        category: 'technology' as const,
        description: 'Frontend development framework',
        icon: '⚛️',
        color: '#10B981',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'high' as const,
          tags: ['frontend', 'react', 'typescript'],
          parentNodes: ['tech-1'],
        }
      } as MindMapNodeData
    },
    {
      id: 'tech-3',
      type: 'mindmap',
      position: { x: 750, y: -50 },
      data: {
        label: 'Node.js & Express',
        category: 'technology' as const,
        description: 'Backend server infrastructure',
        icon: '🚀',
        color: '#10B981',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'high' as const,
          tags: ['backend', 'nodejs', 'express'],
          parentNodes: ['tech-1'],
        }
      } as MindMapNodeData
    },
    {
      id: 'method-1',
      type: 'mindmap',
      position: { x: 400, y: 500 },
      data: {
        label: 'Teaching Methods',
        category: 'method' as const,
        description: 'Modern pedagogical approaches',
        icon: '⚙️',
        color: '#F59E0B',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'medium' as const,
          tags: ['pedagogy', 'methods', 'teaching'],
          parentNodes: ['root-1'],
          childNodes: ['method-2', 'method-3'],
        }
      } as MindMapNodeData
    },
    {
      id: 'method-2',
      type: 'mindmap',
      position: { x: 250, y: 650 },
      data: {
        label: 'Interactive Learning',
        category: 'method' as const,
        description: 'Hands-on engagement strategies',
        icon: '🎯',
        color: '#F59E0B',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'high' as const,
          tags: ['interactive', 'engagement', 'hands-on'],
          parentNodes: ['method-1'],
        }
      } as MindMapNodeData
    },
    {
      id: 'method-3',
      type: 'mindmap',
      position: { x: 550, y: 650 },
      data: {
        label: 'Collaborative Learning',
        category: 'resource' as const,
        description: 'Team-based learning approaches',
        icon: '👥',
        color: '#EF4444',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          priority: 'medium' as const,
          tags: ['collaboration', 'teamwork', 'social'],
          parentNodes: ['method-1'],
        }
      } as MindMapNodeData
    }
  ] as Node<MindMapNodeData>[],
  
  edges: [
    {
      id: 'edge-root-ai',
      source: 'root-1',
      target: 'ai-1',
      type: 'default',
      animated: true,
      style: { strokeWidth: 3, stroke: '#8B5CF6' },
      markerEnd: { type: 'arrowclosed', color: '#8B5CF6' },
      data: {
        label: 'AI Integration',
        animated: true,
        color: '#8B5CF6',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'hierarchical',
          strength: 'strong',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-ai-personalized',
      source: 'ai-1',
      target: 'ai-2',
      type: 'default',
      animated: false,
      style: { strokeWidth: 2, stroke: '#8B5CF6' },
      markerEnd: { type: 'arrowclosed', color: '#8B5CF6' },
      data: {
        label: 'Enables',
        color: '#8B5CF6',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'functional',
          strength: 'medium',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-ai-assessment',
      source: 'ai-1',
      target: 'ai-3',
      type: 'default',
      animated: false,
      style: { strokeWidth: 2, stroke: '#06B6D4' },
      markerEnd: { type: 'arrowclosed', color: '#06B6D4' },
      data: {
        label: 'Powers',
        color: '#06B6D4',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'functional',
          strength: 'medium',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-root-tech',
      source: 'root-1',
      target: 'tech-1',
      type: 'default',
      animated: true,
      style: { strokeWidth: 3, stroke: '#10B981' },
      markerEnd: { type: 'arrowclosed', color: '#10B981' },
      data: {
        label: 'Built With',
        animated: true,
        color: '#10B981',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'hierarchical',
          strength: 'strong',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-tech-react',
      source: 'tech-1',
      target: 'tech-2',
      type: 'default',
      animated: false,
      style: { strokeWidth: 2, stroke: '#10B981' },
      markerEnd: { type: 'arrowclosed', color: '#10B981' },
      data: {
        label: 'Frontend',
        color: '#10B981',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'component',
          strength: 'strong',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-tech-node',
      source: 'tech-1',
      target: 'tech-3',
      type: 'default',
      animated: false,
      style: { strokeWidth: 2, stroke: '#10B981' },
      markerEnd: { type: 'arrowclosed', color: '#10B981' },
      data: {
        label: 'Backend',
        color: '#10B981',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'component',
          strength: 'strong',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-root-method',
      source: 'root-1',
      target: 'method-1',
      type: 'default',
      animated: true,
      style: { strokeWidth: 3, stroke: '#F59E0B' },
      markerEnd: { type: 'arrowclosed', color: '#F59E0B' },
      data: {
        label: 'Implements',
        animated: true,
        color: '#F59E0B',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'hierarchical',
          strength: 'strong',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-method-interactive',
      source: 'method-1',
      target: 'method-2',
      type: 'default',
      animated: false,
      style: { strokeWidth: 2, stroke: '#F59E0B' },
      markerEnd: { type: 'arrowclosed', color: '#F59E0B' },
      data: {
        label: 'Includes',
        color: '#F59E0B',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'categorical',
          strength: 'medium',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-method-collaborative',
      source: 'method-1',
      target: 'method-3',
      type: 'default',
      animated: false,
      style: { strokeWidth: 2, stroke: '#EF4444' },
      markerEnd: { type: 'arrowclosed', color: '#EF4444' },
      data: {
        label: 'Features',
        color: '#EF4444',
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'categorical',
          strength: 'medium',
        }
      } as MindMapEdgeData
    },
    // Cross-connections for richer mind map
    {
      id: 'edge-ai-tech',
      source: 'ai-2',
      target: 'tech-2',
      type: 'bezier',
      animated: false,
      style: { strokeWidth: 1, stroke: '#9CA3AF', strokeDasharray: '5,5' },
      data: {
        label: 'Uses',
        color: '#9CA3AF',
        dashed: true,
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'dependency',
          strength: 'weak',
        }
      } as MindMapEdgeData
    },
    {
      id: 'edge-assessment-interactive',
      source: 'ai-3',
      target: 'method-2',
      type: 'smoothstep',
      animated: false,
      style: { strokeWidth: 1, stroke: '#9CA3AF', strokeDasharray: '5,5' },
      data: {
        label: 'Enhances',
        color: '#9CA3AF',
        dashed: true,
        metadata: {
          createdAt: new Date().toISOString(),
          createdBy: 'system',
          version: 1,
          status: 'approved' as const,
          type: 'enhancement',
          strength: 'weak',
        }
      } as MindMapEdgeData
    }
  ] as Edge<MindMapEdgeData>[]
};

// Sample mind map templates for different subjects
export const mindMapTemplates = {
  'project-management': {
    title: 'Project Management',
    description: 'Comprehensive project management mind map',
    nodes: [
      {
        id: 'pm-root',
        type: 'mindmap',
        position: { x: 400, y: 300 },
        data: {
          label: 'Project Management',
          category: 'method' as const,
          description: 'Central project management hub',
          icon: '📋',
          color: '#3B82F6',
        } as MindMapNodeData
      },
      // Add more template nodes...
    ] as Node<MindMapNodeData>[],
    edges: [] as Edge<MindMapEdgeData>[]
  },
  
  'software-development': {
    title: 'Software Development',
    description: 'Software development lifecycle mind map',
    nodes: [
      {
        id: 'dev-root',
        type: 'mindmap',
        position: { x: 400, y: 300 },
        data: {
          label: 'Software Development',
          category: 'technology' as const,
          description: 'Software development process',
          icon: '💻',
          color: '#10B981',
        } as MindMapNodeData
      },
      // Add more template nodes...
    ] as Node<MindMapNodeData>[],
    edges: [] as Edge<MindMapEdgeData>[]
  }
};

export default dummyMindMapData;
