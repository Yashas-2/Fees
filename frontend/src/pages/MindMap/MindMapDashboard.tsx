import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Plus, 
  Brain, 
  Users, 
  Download, 
  Clock, 
  Eye,
  Edit,
  Share2,
  BookOpen,
  Target,
  Lightbulb,
  Settings,
  TrendingUp
} from 'lucide-react';

// Mock data for saved mind maps
const savedMindMaps = [
  {
    id: 1,
    title: 'Educational Technology Framework',
    description: 'Comprehensive overview of educational technology tools and methodologies',
    lastModified: '2024-01-15',
    nodes: 45,
    collaborators: 3,
    category: 'education',
    tags: ['technology', 'framework', 'teaching'],
  },
  {
    id: 2,
    title: 'AI in Learning',
    description: 'Mind map exploring artificial intelligence applications in education',
    lastModified: '2024-01-14',
    nodes: 32,
    collaborators: 1,
    category: 'ai',
    tags: ['ai', 'machine learning', 'adaptive learning'],
  },
  {
    id: 3,
    title: 'Assessment Methods',
    description: 'Various assessment strategies and evaluation techniques',
    lastModified: '2024-01-12',
    nodes: 28,
    collaborators: 5,
    category: 'assessment',
    tags: ['evaluation', 'testing', 'rubrics'],
  },
];

// Quick templates
const templates = [
  {
    id: 'educational-framework',
    title: 'Educational Framework',
    description: 'Start with a basic educational structure',
    icon: '🎓',
    category: 'education',
  },
  {
    id: 'learning-objectives',
    title: 'Learning Objectives',
    description: 'Map out learning goals and outcomes',
    icon: '🎯',
    category: 'assessment',
  },
  {
    id: 'technology-integration',
    title: 'Technology Integration',
    description: 'Plan technology tools and resources',
    icon: '💻',
    category: 'technology',
  },
  {
    id: 'research-project',
    title: 'Research Project',
    description: 'Organize research methodology and findings',
    icon: '🔬',
    category: 'method',
  },
];

const MindMapDashboard: React.FC = () => {
  const navigate = useNavigate();

  const handleCreateNew = () => {
    navigate('/mindmap/create');
  };

  const handleOpenMindMap = (id: number) => {
    navigate(`/mindmap/edit/${id}`);
  };

  const handleViewMindMap = (id: number) => {
    navigate(`/mindmap/view/${id}`);
  };

  const handleUseTemplate = (templateId: string) => {
    navigate(`/mindmap/create?template=${templateId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
                <Brain className="w-8 h-8 text-blue-600" />
                Mind Map Studio
              </h1>
              <p className="text-gray-600 mt-2">
                Create, collaborate, and visualize your ideas with interactive mind maps
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button onClick={handleCreateNew} size="lg" className="gap-2" variant="outline">
                <Plus className="w-5 h-5" />
                Create New Mind Map
              </Button>
              <Button 
                onClick={() => navigate('/mindmap/enhanced')} 
                size="lg" 
                className="gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                🚀 Enhanced Creator
              </Button>
            </div>
          </div>
        </div>

        {/* Feature Highlight Banner */}
        <div className="mb-8">
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-3 rounded-lg">
                    🎛️
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      🌟 NEW: Complete React Flow Implementation
                    </h3>
                    <p className="text-gray-600">
                      Experience ALL 70+ React Flow features: Dark/Light themes, Export (PNG/SVG/JSON), 
                      Layout engines (Dagre/ELK), Animations, Advanced interactions & Professional UI
                    </p>
                  </div>
                </div>
                <Button 
                  onClick={() => navigate('/mindmap/enhanced')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Try Enhanced Creator →
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Mind Maps</p>
                  <p className="text-2xl font-bold text-gray-900">{savedMindMaps.length}</p>
                </div>
                <BookOpen className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Nodes</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {savedMindMaps.reduce((sum, map) => sum + map.nodes, 0)}
                  </p>
                </div>
                <Target className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Collaborators</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {savedMindMaps.reduce((sum, map) => sum + map.collaborators, 0)}
                  </p>
                </div>
                <Users className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">This Month</p>
                  <p className="text-2xl font-bold text-gray-900">12</p>
                </div>
                <TrendingUp className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Templates Section */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  Quick Start Templates
                </CardTitle>
                <CardDescription>
                  Jump start your mind mapping with pre-built templates
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                {templates.map((template) => (
                  <div
                    key={template.id}
                    className="p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 cursor-pointer transition-colors"
                    onClick={() => handleUseTemplate(template.id)}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{template.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-medium text-sm text-gray-900">
                          {template.title}
                        </h4>
                        <p className="text-xs text-gray-600 mt-1">
                          {template.description}
                        </p>
                        <Badge variant="secondary" className="mt-2 text-xs">
                          {template.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Recent Mind Maps */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    Recent Mind Maps
                  </div>
                  <Button variant="outline" size="sm">
                    View All
                  </Button>
                </CardTitle>
                <CardDescription>
                  Your recently modified mind maps and collaborations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {savedMindMaps.map((mindMap) => (
                    <div
                      key={mindMap.id}
                      className="p-4 rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">
                            {mindMap.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {mindMap.description}
                          </p>
                          
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1">
                              <Target className="w-3 h-3" />
                              {mindMap.nodes} nodes
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="w-3 h-3" />
                              {mindMap.collaborators} collaborators
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {mindMap.lastModified}
                            </span>
                          </div>

                          <div className="flex items-center gap-2 mt-3">
                            {mindMap.tags.map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 ml-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleViewMindMap(mindMap.id)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenMindMap(mindMap.id)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Features & Capabilities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Brain className="w-6 h-6 text-blue-600" />
                  <h3 className="font-semibold">Interactive Nodes</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Create rich, interactive nodes with categories, descriptions, and metadata for comprehensive mind mapping.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Users className="w-6 h-6 text-purple-600" />
                  <h3 className="font-semibold">Real-time Collaboration</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Work together with your team in real-time, see live updates, and track all contributions seamlessly.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Download className="w-6 h-6 text-green-600" />
                  <h3 className="font-semibold">Export & Import</h3>
                </div>
                <p className="text-sm text-gray-600">
                  Export your mind maps in various formats or import existing data to continue your work across platforms.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MindMapDashboard;
