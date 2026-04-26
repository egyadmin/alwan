import React, { useRef, useState, useEffect, forwardRef } from 'react';
import { Stage, Layer, Line, Image as KonvaImage } from 'react-konva';
import { getStroke } from 'perfect-freehand';
import rough from 'roughjs';
import useImage from 'use-image';

interface Point {
  x: number;
  y: number;
}

interface PetroglyphCanvasProps {
  tool: string;
  color: string;
  brushSize: number;
  pressure: number;
  roughness: number;
  showGuide: boolean;
  guideImage: string;
  onUpdate?: () => void;
}

interface DrawingState {
  lines: any[];
  tool: string;
  color: string;
  brushSize: number;
  pressure: number;
  roughness: number;
}

const PetroglyphCanvas = forwardRef<any, PetroglyphCanvasProps>(({
  tool,
  color,
  brushSize,
  pressure,
  roughness,
  showGuide,
  guideImage,
  onUpdate
}, ref) => {
  const [lines, setLines] = useState<any[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);
  const stageRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const [guide] = useImage(guideImage);
  const lastPoint = useRef<Point | null>(null);
  const [history, setHistory] = useState<DrawingState[]>([]);
  const [historyStep, setHistoryStep] = useState(-1);

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const height = width * 0.75; // Maintain 4:3 aspect ratio
        setStageSize({ width, height });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    if (ref) {
      // @ts-ignore
      ref.current = {
        stageRef: stageRef.current,
        undo: handleUndo,
        redo: handleRedo,
        clear: handleClear,
        save: handleSave,
        canUndo: historyStep > 0,
        canRedo: historyStep < history.length - 1
      };
    }
  }, [ref, historyStep, history]);

  const saveToHistory = (newLines: any[]) => {
    const newState: DrawingState = {
      lines: newLines,
      tool,
      color,
      brushSize,
      pressure,
      roughness
    };

    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(newState);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyStep > 0) {
      setHistoryStep(historyStep - 1);
      const previousState = history[historyStep - 1];
      setLines(previousState.lines);
    }
  };

  const handleRedo = () => {
    if (historyStep < history.length - 1) {
      setHistoryStep(historyStep + 1);
      const nextState = history[historyStep + 1];
      setLines(nextState.lines);
    }
  };

  const handleClear = () => {
    const newState: DrawingState = {
      lines: [],
      tool,
      color,
      brushSize,
      pressure,
      roughness
    };
    setLines([]);
    setHistory([newState]);
    setHistoryStep(0);
  };

  const handleSave = () => {
    if (stageRef.current) {
      const dataURL = stageRef.current.toDataURL();
      const link = document.createElement('a');
      link.download = 'petroglyph.png';
      link.href = dataURL;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const getToolSettings = () => {
    const scaleFactor = stageSize.width / 800; // Scale tools based on canvas size
    switch (tool) {
      case 'chisel':
        return {
          size: brushSize * 0.5 * scaleFactor,
          thinning: 0.7,
          streamline: 0.5,
          smoothing: 0.5,
          pressure: pressure * 1.5,
          roughness: roughness * 1.2,
        };
      case 'hammer':
        return {
          size: brushSize * 1.5 * scaleFactor,
          thinning: 0.3,
          streamline: 0.3,
          smoothing: 0.3,
          pressure: pressure * 2,
          roughness: roughness * 1.5,
        };
      case 'brush':
        return {
          size: brushSize * 0.8 * scaleFactor,
          thinning: 0.5,
          streamline: 0.6,
          smoothing: 0.7,
          pressure: pressure,
          roughness: roughness * 0.5,
        };
      default:
        return {
          size: brushSize * scaleFactor,
          thinning: 0.5,
          streamline: 0.5,
          smoothing: 0.5,
          pressure: pressure,
          roughness: roughness,
        };
    }
  };

  const createStroke = (points: Point[]) => {
    const settings = getToolSettings();
    return getStroke(points.map(p => [p.x, p.y]), {
      size: settings.size,
      thinning: settings.thinning,
      smoothing: settings.smoothing,
      streamline: settings.streamline,
      easing: (t) => t,
      start: {
        taper: settings.pressure * 50,
        cap: true
      },
      end: {
        taper: settings.pressure * 50,
        cap: true
      }
    });
  };

  const getPointerPosition = (e: any) => {
    const stage = e.target.getStage();
    const touch = e.touches ? e.touches[0] : null;
    return touch ? stage.getPointerPosition(touch) : stage.getPointerPosition();
  };

  const handleStart = (e: any) => {
    e.evt.preventDefault();
    setIsDrawing(true);
    const pos = getPointerPosition(e);
    setCurrentPoints([{ x: pos.x, y: pos.y }]);
    lastPoint.current = { x: pos.x, y: pos.y };

    const settings = getToolSettings();
    const newLine = {
      tool,
      points: [pos.x, pos.y],
      color,
      settings,
      roughness: settings.roughness
    };

    setLines([...lines, newLine]);
  };

  const handleMove = (e: any) => {
    e.evt.preventDefault();
    if (!isDrawing) return;

    const pos = getPointerPosition(e);
    
    if (lastPoint.current) {
      const dx = pos.x - lastPoint.current.x;
      const dy = pos.y - lastPoint.current.y;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance > 1) {
        setCurrentPoints(currentPoints => [...currentPoints, { x: pos.x, y: pos.y }]);
        
        const newLines = [...lines];
        const lastLine = newLines[newLines.length - 1];
        lastLine.points = lastLine.points.concat([pos.x, pos.y]);
        
        setLines(newLines);
        lastPoint.current = { x: pos.x, y: pos.y };
      }
    }
  };

  const handleEnd = (e: any) => {
    e.evt.preventDefault();
    setIsDrawing(false);
    lastPoint.current = null;

    if (currentPoints.length >= 2) {
      const stroke = createStroke(currentPoints);
      saveToHistory(lines);
    }

    setCurrentPoints([]);
    if (onUpdate) onUpdate();
  };

  return (
    <div ref={containerRef} className="w-full">
      <Stage
        width={stageSize.width}
        height={stageSize.height}
        ref={stageRef}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        className="bg-stone-200 rounded-lg shadow-inner touch-none"
      >
        <Layer>
          {showGuide && guide && (
            <KonvaImage
              image={guide}
              width={stageSize.width}
              height={stageSize.height}
              opacity={0.3}
            />
          )}

          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke={line.color}
              strokeWidth={line.tool === 'chisel' ? line.settings.size / 2 : line.settings.size}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={line.tool === 'eraser' ? 'destination-out' : 'source-over'}
              opacity={line.tool === 'brush' ? 0.8 : 1}
            />
          ))}

          {isDrawing && currentPoints.length >= 2 && (
            <Line
              points={currentPoints.flatMap(p => [p.x, p.y])}
              stroke={color}
              strokeWidth={tool === 'chisel' ? brushSize / 2 : brushSize}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={tool === 'eraser' ? 'destination-out' : 'source-over'}
              opacity={tool === 'brush' ? 0.8 : 1}
            />
          )}
        </Layer>
      </Stage>
    </div>
  );
});

export default PetroglyphCanvas;