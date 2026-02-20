import { Node, Edge } from '@xyflow/react';

export interface AnimationConfig {
  duration: number;
  easing: string;
  delay?: number;
}

// Node animation utilities
export const animateNodePosition = (
  nodeId: string,
  fromPosition: { x: number; y: number },
  toPosition: { x: number; y: number },
  config: AnimationConfig
): Promise<void> => {
  return new Promise((resolve) => {
    const nodeElement = document.querySelector(`[data-id="${nodeId}"]`) as HTMLElement;
    if (!nodeElement) {
      resolve();
      return;
    }

    const { duration, easing, delay = 0 } = config;
    
    // Apply CSS transition
    nodeElement.style.transition = `transform ${duration}ms ${easing}`;
    
    setTimeout(() => {
      const deltaX = toPosition.x - fromPosition.x;
      const deltaY = toPosition.y - fromPosition.y;
      
      nodeElement.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      
      setTimeout(() => {
        nodeElement.style.transition = '';
        nodeElement.style.transform = '';
        resolve();
      }, duration);
    }, delay);
  });
};

// Node entrance animations
export const animateNodeEntrance = (
  nodeId: string,
  animationType: 'fade' | 'scale' | 'slide' | 'bounce' | 'flip',
  config: AnimationConfig
): Promise<void> => {
  return new Promise((resolve) => {
    const nodeElement = document.querySelector(`[data-id="${nodeId}"]`) as HTMLElement;
    if (!nodeElement) {
      resolve();
      return;
    }

    const { duration, easing, delay = 0 } = config;
    
    // Set initial state
    switch (animationType) {
      case 'fade':
        nodeElement.style.opacity = '0';
        break;
      case 'scale':
        nodeElement.style.transform = 'scale(0)';
        break;
      case 'slide':
        nodeElement.style.transform = 'translateY(-50px)';
        nodeElement.style.opacity = '0';
        break;
      case 'bounce':
        nodeElement.style.transform = 'scale(0.3)';
        break;
      case 'flip':
        nodeElement.style.transform = 'rotateY(90deg)';
        break;
    }

    setTimeout(() => {
      nodeElement.style.transition = `all ${duration}ms ${easing}`;
      
      // Animate to final state
      switch (animationType) {
        case 'fade':
          nodeElement.style.opacity = '1';
          break;
        case 'scale':
          nodeElement.style.transform = 'scale(1)';
          break;
        case 'slide':
          nodeElement.style.transform = 'translateY(0)';
          nodeElement.style.opacity = '1';
          break;
        case 'bounce':
          nodeElement.style.transform = 'scale(1)';
          nodeElement.style.transition = `all ${duration}ms cubic-bezier(0.68, -0.55, 0.265, 1.55)`;
          break;
        case 'flip':
          nodeElement.style.transform = 'rotateY(0deg)';
          break;
      }

      setTimeout(() => {
        nodeElement.style.transition = '';
        resolve();
      }, duration);
    }, delay);
  });
};

// Edge animations
export const animateEdgeDrawing = (
  edgeId: string,
  config: AnimationConfig
): Promise<void> => {
  return new Promise((resolve) => {
    const edgeElement = document.querySelector(`[data-testid="rf__edge-${edgeId}"] path`) as SVGPathElement;
    if (!edgeElement) {
      resolve();
      return;
    }

    const { duration, delay = 0 } = config;
    const pathLength = edgeElement.getTotalLength();
    
    // Set initial state for path drawing
    edgeElement.style.strokeDasharray = `${pathLength}`;
    edgeElement.style.strokeDashoffset = `${pathLength}`;
    edgeElement.style.transition = `stroke-dashoffset ${duration}ms ease-in-out`;
    
    setTimeout(() => {
      edgeElement.style.strokeDashoffset = '0';
      
      setTimeout(() => {
        edgeElement.style.strokeDasharray = '';
        edgeElement.style.strokeDashoffset = '';
        edgeElement.style.transition = '';
        resolve();
      }, duration);
    }, delay);
  });
};

// Pulse animation for nodes
export const pulseNode = (nodeId: string, pulses: number = 3): void => {
  const nodeElement = document.querySelector(`[data-id="${nodeId}"]`) as HTMLElement;
  if (!nodeElement) return;

  let currentPulse = 0;
  
  const doPulse = () => {
    if (currentPulse >= pulses) return;
    
    nodeElement.style.transition = 'transform 200ms ease-in-out';
    nodeElement.style.transform = 'scale(1.1)';
    
    setTimeout(() => {
      nodeElement.style.transform = 'scale(1)';
      currentPulse++;
      
      setTimeout(() => {
        if (currentPulse < pulses) {
          doPulse();
        } else {
          nodeElement.style.transition = '';
        }
      }, 200);
    }, 200);
  };
  
  doPulse();
};

// Shake animation for error states
export const shakeNode = (nodeId: string): void => {
  const nodeElement = document.querySelector(`[data-id="${nodeId}"]`) as HTMLElement;
  if (!nodeElement) return;

  const keyframes = [
    { transform: 'translateX(0)' },
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(10px)' },
    { transform: 'translateX(-10px)' },
    { transform: 'translateX(10px)' },
    { transform: 'translateX(-5px)' },
    { transform: 'translateX(5px)' },
    { transform: 'translateX(0)' }
  ];

  const animation = nodeElement.animate(keyframes, {
    duration: 500,
    easing: 'ease-in-out'
  });

  animation.onfinish = () => {
    nodeElement.style.transform = '';
  };
};

// Glow effect for highlighting
export const glowNode = (nodeId: string, color: string = '#3b82f6', duration: number = 2000): void => {
  const nodeElement = document.querySelector(`[data-id="${nodeId}"]`) as HTMLElement;
  if (!nodeElement) return;

  nodeElement.style.transition = `box-shadow ${duration}ms ease-in-out`;
  nodeElement.style.boxShadow = `0 0 20px ${color}, 0 0 40px ${color}`;
  
  setTimeout(() => {
    nodeElement.style.boxShadow = '';
    setTimeout(() => {
      nodeElement.style.transition = '';
    }, duration);
  }, duration);
};

// Flow animation along edges
export const animateDataFlow = (edgeId: string, direction: 'forward' | 'backward' = 'forward'): void => {
  const edgeElement = document.querySelector(`[data-testid="rf__edge-${edgeId}"] path`) as SVGPathElement;
  if (!edgeElement) return;

  // Create animated circle
  const svg = edgeElement.closest('svg');
  if (!svg) return;

  const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  circle.setAttribute('r', '4');
  circle.setAttribute('fill', '#3b82f6');
  circle.style.opacity = '0.8';

  const pathLength = edgeElement.getTotalLength();
  let position = direction === 'forward' ? 0 : pathLength;
  const step = direction === 'forward' ? 2 : -2;
  
  svg.appendChild(circle);

  const animate = () => {
    if ((direction === 'forward' && position > pathLength) || 
        (direction === 'backward' && position < 0)) {
      svg.removeChild(circle);
      return;
    }

    const point = edgeElement.getPointAtLength(position);
    circle.setAttribute('cx', point.x.toString());
    circle.setAttribute('cy', point.y.toString());
    
    position += step;
    requestAnimationFrame(animate);
  };

  animate();
};

// Sequential node animations
export const animateNodesSequentially = async (
  nodeIds: string[],
  animationType: 'fade' | 'scale' | 'slide' | 'bounce' | 'flip',
  config: AnimationConfig,
  stagger: number = 100
): Promise<void> => {
  for (let i = 0; i < nodeIds.length; i++) {
    const delay = i * stagger;
    animateNodeEntrance(nodeIds[i], animationType, { ...config, delay });
  }
  
  // Wait for all animations to complete
  const totalTime = config.duration + (nodeIds.length - 1) * stagger;
  await new Promise(resolve => setTimeout(resolve, totalTime));
};

// Ripple effect from a center node
export const createRippleEffect = (centerNodeId: string, affectedNodeIds: string[]): void => {
  const centerElement = document.querySelector(`[data-id="${centerNodeId}"]`) as HTMLElement;
  if (!centerElement) return;

  // Create ripple circles
  const centerRect = centerElement.getBoundingClientRect();
  const centerX = centerRect.left + centerRect.width / 2;
  const centerY = centerRect.top + centerRect.height / 2;

  const ripple = document.createElement('div');
  ripple.style.position = 'fixed';
  ripple.style.left = centerX + 'px';
  ripple.style.top = centerY + 'px';
  ripple.style.width = '10px';
  ripple.style.height = '10px';
  ripple.style.border = '2px solid #3b82f6';
  ripple.style.borderRadius = '50%';
  ripple.style.transform = 'translate(-50%, -50%)';
  ripple.style.pointerEvents = 'none';
  ripple.style.zIndex = '1000';
  ripple.style.opacity = '0.7';

  document.body.appendChild(ripple);

  // Animate ripple expansion
  const animation = ripple.animate([
    { transform: 'translate(-50%, -50%) scale(1)', opacity: '0.7' },
    { transform: 'translate(-50%, -50%) scale(20)', opacity: '0' }
  ], {
    duration: 1000,
    easing: 'ease-out'
  });

  animation.onfinish = () => {
    document.body.removeChild(ripple);
  };

  // Animate affected nodes
  affectedNodeIds.forEach((nodeId, index) => {
    setTimeout(() => {
      pulseNode(nodeId, 1);
    }, index * 100);
  });
};

export const animationPresets = {
  entrance: {
    fade: { duration: 300, easing: 'ease-out' },
    scale: { duration: 400, easing: 'cubic-bezier(0.34, 1.56, 0.64, 1)' },
    slide: { duration: 350, easing: 'ease-out' },
    bounce: { duration: 600, easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' },
    flip: { duration: 500, easing: 'ease-in-out' }
  },
  movement: {
    smooth: { duration: 800, easing: 'ease-in-out' },
    quick: { duration: 300, easing: 'ease-out' },
    bouncy: { duration: 600, easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)' }
  }
};
