import React, { useState, useCallback } from 'react';
import { Panel } from '@xyflow/react';
import { useMindMapStore } from '../stores/mindMapStore';
import { 
  animateNodeEntrance, 
  animateEdgeDrawing, 
  pulseNode, 
  shakeNode, 
  glowNode, 
  animateDataFlow, 
  createRippleEffect,
  animationPresets 
} from '../utils/animationUtils';

const FeatureShowcase: React.FC = () => {
  const [isShowcasing, setIsShowcasing] = useState(false);
  const { nodes, edges, addNode, addEdge } = useMindMapStore();

  const runFeatureShowcase = useCallback(async () => {
    if (isShowcasing) return;
    
    setIsShowcasing(true);
    
    try {
      // 1. Create sample nodes with animations
      console.log('🎭 Starting React Flow Feature Showcase...');
      
      // Add animated nodes
      const showcaseNodes = [
        { id: 'showcase-1', label: 'Feature Demo', category: 'education' as const, icon: '🎭', color: '#FF6B6B' },
        { id: 'showcase-2', label: 'Animations', category: 'technology' as const, icon: '✨', color: '#4ECDC4' },
        { id: 'showcase-3', label: 'Layouts', category: 'method' as const, icon: '📐', color: '#45B7D1' },
        { id: 'showcase-4', label: 'Interactions', category: 'ai' as const, icon: '🎮', color: '#96CEB4' },
        { id: 'showcase-5', label: 'Export', category: 'resource' as const, icon: '📤', color: '#FFEAA7' },
      ];

      // Add nodes with different entrance animations
      for (let i = 0; i < showcaseNodes.length; i++) {
        const node = showcaseNodes[i];
        const position = {
          x: 100 + (i % 3) * 250,
          y: 100 + Math.floor(i / 3) * 200
        };
        
        addNode(node, position);
        
        // Wait a bit then animate entrance
        setTimeout(() => {
          const animationTypes: Array<'fade' | 'scale' | 'slide' | 'bounce' | 'flip'> = 
            ['fade', 'scale', 'slide', 'bounce', 'flip'];
          const animationType = animationTypes[i % animationTypes.length];
          
          animateNodeEntrance(
            `showcase-${i + 1}`, 
            animationType, 
            animationPresets.entrance[animationType]
          );
        }, i * 200);
      }

      // Wait for node creation
      await new Promise(resolve => setTimeout(resolve, 2000));

      // 2. Create animated edges
      const edgeConnections = [
        ['showcase-1', 'showcase-2'],
        ['showcase-1', 'showcase-3'],
        ['showcase-2', 'showcase-4'],
        ['showcase-3', 'showcase-5'],
      ];

      for (const [source, target] of edgeConnections) {
        addEdge(source, target);
        
        setTimeout(() => {
          animateEdgeDrawing(`${source}-${target}`, { duration: 800, easing: 'ease-in-out' });
        }, 100);
      }

      await new Promise(resolve => setTimeout(resolve, 1500));

      // 3. Demonstrate various animations
      console.log('🎨 Demonstrating animations...');
      
      // Pulse animation
      setTimeout(() => pulseNode('showcase-1', 3), 500);
      
      // Glow effect
      setTimeout(() => glowNode('showcase-2', '#4ECDC4', 2000), 1000);
      
      // Data flow animation
      setTimeout(() => {
        animateDataFlow('showcase-1-showcase-2', 'forward');
        animateDataFlow('showcase-1-showcase-3', 'forward');
      }, 1500);

      // Ripple effect
      setTimeout(() => {
        createRippleEffect('showcase-1', ['showcase-2', 'showcase-3', 'showcase-4', 'showcase-5']);
      }, 2500);

      await new Promise(resolve => setTimeout(resolve, 4000));

      console.log(' Feature showcase completed!');
      
    } catch (error) {
      console.error(' Error in feature showcase:', error);
    } finally {
      setIsShowcasing(false);
    }
  }, [isShowcasing, addNode, addEdge]);

  return (
    <Panel position="top-center" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-lg shadow-xl">
      <div className="text-center">
        <h3 className="text-lg font-bold mb-2">🎭 React Flow Feature Showcase</h3>
        <p className="text-sm mb-3 opacity-90">
          Experience live demonstrations of all React Flow capabilities
        </p>
        
        <button
          onClick={runFeatureShowcase}
          disabled={isShowcasing}
          className={`px-6 py-2 rounded-lg font-medium transition-all ${
            isShowcasing 
              ? 'bg-gray-500 cursor-not-allowed' 
              : 'bg-white text-purple-600 hover:bg-gray-100 transform hover:scale-105'
          }`}
        >
          {isShowcasing ? '🎬 Showcase Running...' : '🚀 Start Feature Demo'}
        </button>

        <div className="mt-3 text-xs opacity-75">
          <div className="grid grid-cols-2 gap-2">
            <div>✨ Entrance Animations</div>
            <div>📐 Auto Layouts</div>
            <div>🎮 Interactions</div>
            <div>📤 Export Features</div>
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default FeatureShowcase;
