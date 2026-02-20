import { toPng, toJpeg, toSvg } from 'html-to-image';

export interface ExportOptions {
  format: 'png' | 'jpg' | 'svg';
  quality?: number;
  filename?: string;
  width?: number;
  height?: number;
}

export const downloadImage = async (
  element: HTMLElement,
  options: ExportOptions
): Promise<void> => {
  const {
    format,
    quality = 1,
    filename = `mindmap-${Date.now()}`,
    width,
    height
  } = options;

  try {
    let dataUrl: string;
    
    const config = {
      quality,
      width,
      height,
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    };

    switch (format) {
      case 'png':
        dataUrl = await toPng(element, config);
        break;
      case 'jpg':
        dataUrl = await toJpeg(element, { ...config, quality });
        break;
      case 'svg':
        dataUrl = await toSvg(element, config);
        break;
      default:
        throw new Error(`Unsupported format: ${format}`);
    }

    // Create download link
    const link = document.createElement('a');
    link.download = `${filename}.${format}`;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error('Error exporting image:', error);
    throw error;
  }
};

export const getReactFlowBounds = (element: HTMLElement) => {
  const reactFlowNode = element.querySelector('.react-flow');
  if (reactFlowNode) {
    return reactFlowNode.getBoundingClientRect();
  }
  return element.getBoundingClientRect();
};

export const exportMindMapAsImage = async (
  reactFlowWrapper: HTMLElement | null,
  options: ExportOptions
): Promise<void> => {
  if (!reactFlowWrapper) {
    throw new Error('React Flow wrapper element not found');
  }

  const reactFlowElement = reactFlowWrapper.querySelector('.react-flow') as HTMLElement;
  if (!reactFlowElement) {
    throw new Error('React Flow element not found');
  }

  await downloadImage(reactFlowElement, options);
};

export const exportMindMapAsJSON = (nodes: any[], edges: any[], filename?: string): void => {
  const data = {
    mindmap: {
      nodes,
      edges,
      metadata: {
        exportedAt: new Date().toISOString(),
        version: '1.0.0',
        totalNodes: nodes.length,
        totalEdges: edges.length,
      }
    }
  };

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${filename || 'mindmap'}.json`;
  link.click();
  URL.revokeObjectURL(url);
};
