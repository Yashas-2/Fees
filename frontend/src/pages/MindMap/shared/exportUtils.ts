// Export utilities for mind map
import { toPng, toJpeg, toSvg } from 'html-to-image';

export interface ExportOptions {
  format?: 'png' | 'jpg' | 'svg';
  quality?: number;
  filename?: string;
  width?: number;
  height?: number;
}

/**
 * Export mind map as image
 */
export const exportMindMapAsImage = async (
  element: HTMLElement,
  options: ExportOptions = {}
): Promise<void> => {
  if (!element) {
    throw new Error('Element not found for export');
  }

  const {
    format = 'png',
    quality = 1,
    filename = 'mindmap',
    width,
    height
  } = options;

  try {
    let dataUrl: string;
    
    const exportOptions = {
      quality,
      width,
      height,
      backgroundColor: '#ffffff',
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      }
    };

    switch (format) {
      case 'png':
        dataUrl = await toPng(element, exportOptions);
        break;
      case 'jpg':
        dataUrl = await toJpeg(element, exportOptions);
        break;
      case 'svg':
        dataUrl = await toSvg(element, exportOptions);
        break;
      default:
        throw new Error(`Unsupported export format: ${format}`);
    }

    // Create download link
    const link = document.createElement('a');
    link.download = `${filename}.${format}`;
    link.href = dataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Export failed:', error);
    throw new Error(`Failed to export as ${format}: ${error}`);
  }
};

/**
 * Export mind map as SVG
 */
export const exportMindMapAsSVG = async (
  element: HTMLElement,
  filename: string = 'mindmap'
): Promise<void> => {
  return exportMindMapAsImage(element, {
    format: 'svg',
    filename
  });
};

/**
 * Export mind map data as JSON
 */
export const exportMindMapAsJSON = (
  nodes: any[],
  edges: any[],
  filename: string = 'mindmap'
): void => {
  const data = {
    nodes,
    edges,
    exportedAt: new Date().toISOString(),
    version: '1.0'
  };

  const dataStr = JSON.stringify(data, null, 2);
  const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
  
  const link = document.createElement('a');
  link.setAttribute('href', dataUri);
  link.setAttribute('download', `${filename}.json`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Get element for export (finds React Flow wrapper)
 */
export const getExportElement = (): HTMLElement | null => {
  return document.querySelector('.react-flow') as HTMLElement ||
         document.querySelector('.react-flow-wrapper') as HTMLElement ||
         document.querySelector('[data-testid="react-flow-wrapper"]') as HTMLElement;
};

/**
 * Prepare element for export (hide controls, adjust styling)
 */
export const prepareElementForExport = (element: HTMLElement): (() => void) => {
  const controls = element.querySelectorAll('.react-flow__controls, .react-flow__minimap');
  const originalDisplay: string[] = [];
  
  // Hide controls temporarily
  controls.forEach((control, index) => {
    const htmlControl = control as HTMLElement;
    originalDisplay[index] = htmlControl.style.display;
    htmlControl.style.display = 'none';
  });

  // Return cleanup function
  return () => {
    controls.forEach((control, index) => {
      const htmlControl = control as HTMLElement;
      htmlControl.style.display = originalDisplay[index];
    });
  };
};
