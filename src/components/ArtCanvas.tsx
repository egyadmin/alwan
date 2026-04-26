import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Line, Circle, Rect, Shape } from 'react-konva';
import { motion } from 'framer-motion';

interface Point {
  x: number;
  y: number;
}

interface ArtCanvasProps {
  tool: string;
  color: string;
  onUpdate: (evaluation: {
    technicalSkills: number;
    creativity: number;
    composition: number;
    colorHarmony: number;
  }) => void;
}

const ArtCanvas: React.FC<ArtCanvasProps> = ({ tool, color, onUpdate }) => {
  const [lines, setLines] = useState<any[]>([]);
  const [shapes, setShapes] = useState<any[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);
  const stageRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 600, height: 600 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        const height = width; // Keep 1:1 aspect ratio
        setStageSize({ width, height });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const getPointerPosition = (e: any) => {
    if (!stageRef.current) return null;
    const stage = stageRef.current;
    
    // Handle both mouse and touch events
    const evt = e.touches ? e.touches[0] : e;
    const rect = stage.container().getBoundingClientRect();
    
    return {
      x: (evt.clientX - rect.left) * (stage.width() / rect.width),
      y: (evt.clientY - rect.top) * (stage.height() / rect.height)
    };
  };

  const handleStart = (e: any) => {
    e.evt.preventDefault(); // Prevent scrolling on mobile
    const pos = getPointerPosition(e);
    if (!pos) return;

    setIsDrawing(true);
    setCurrentPoints([pos]);

    if (tool === 'brush') {
      setLines([...lines, {
        points: [pos.x, pos.y],
        color: color,
        tool: tool,
      }]);
    }
  };

  const handleMove = (e: any) => {
    e.evt.preventDefault(); // Prevent scrolling on mobile
    if (!isDrawing) return;

    const pos = getPointerPosition(e);
    if (!pos) return;

    if (tool === 'brush') {
      const lastLine = lines[lines.length - 1];
      lastLine.points = lastLine.points.concat([pos.x, pos.y]);
      setLines([...lines.slice(0, -1), lastLine]);
    } else {
      setCurrentPoints([currentPoints[0], pos]);
    }
  };

  const handleEnd = () => {
    setIsDrawing(false);

    if (tool !== 'brush' && currentPoints.length === 2) {
      const [start, end] = currentPoints;
      const newShape = createShape(start, end);
      if (newShape) {
        const repeatedShapes = createRepeatedPattern(newShape);
        setShapes([...shapes, ...repeatedShapes]);
      }
    }

    setCurrentPoints([]);
    evaluateArtwork();
  };

  const createShape = (start: Point, end: Point) => {
    const width = Math.abs(end.x - start.x);
    const height = Math.abs(end.y - start.y);
    const x = Math.min(start.x, end.x);
    const y = Math.min(start.y, end.y);

    return {
      type: 'shape',
      x,
      y,
      width,
      height,
      fill: color,
      opacity: 0.8,
    };
  };

  const createRepeatedPattern = (shape: any) => {
    // Create symmetrical patterns
    const patterns = [shape];
    const centerX = stageSize.width / 2;
    const centerY = stageSize.height / 2;

    // Add mirrored shapes
    patterns.push({
      ...shape,
      x: stageSize.width - shape.x - shape.width,
      y: shape.y,
    });
    patterns.push({
      ...shape,
      x: shape.x,
      y: stageSize.height - shape.y - shape.height,
    });
    patterns.push({
      ...shape,
      x: stageSize.width - shape.x - shape.width,
      y: stageSize.height - shape.y - shape.height,
    });

    return patterns;
  };

  const evaluateArtwork = () => {
    const technicalSkills = Math.min(100, (lines.length + shapes.length) * 5);
    const creativity = Math.min(100, shapes.length * 10);
    const composition = Math.min(100, lines.length * 2);
    const colorHarmony = Math.min(100, shapes.length * 15);

    onUpdate({
      technicalSkills,
      creativity,
      composition,
      colorHarmony,
    });
  };

  return (
    <div ref={containerRef} className="relative w-full touch-none">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Stage
          width={stageSize.width}
          height={stageSize.height}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          ref={stageRef}
          className="bg-white rounded-xl shadow-inner"
          style={{
            touchAction: 'none',
          }}
        >
          <Layer>
            {lines.map((line, i) => (
              <Line
                key={i}
                points={line.points}
                stroke={line.color}
                strokeWidth={5}
                tension={0.5}
                lineCap="round"
                lineJoin="round"
              />
            ))}

            {shapes.map((shape, i) => (
              <Rect
                key={i}
                x={shape.x}
                y={shape.y}
                width={shape.width}
                height={shape.height}
                fill={shape.color}
                opacity={shape.opacity}
              />
            ))}

            {isDrawing && currentPoints.length >= 2 && (
              tool === 'brush' ? (
                <Line
                  points={currentPoints.flatMap(p => [p.x, p.y])}
                  stroke={color}
                  strokeWidth={5}
                  tension={0.5}
                  lineCap="round"
                  lineJoin="round"
                />
              ) : (
                <Rect
                  x={Math.min(currentPoints[0].x, currentPoints[1].x)}
                  y={Math.min(currentPoints[0].y, currentPoints[1].y)}
                  width={Math.abs(currentPoints[1].x - currentPoints[0].x)}
                  height={Math.abs(currentPoints[1].y - currentPoints[0].y)}
                  fill={color}
                  opacity={0.8}
                />
              )
            )}
          </Layer>
        </Stage>
        
        <motion.div 
          className="absolute top-4 right-4 bg-primary-50 px-3 py-2 rounded-lg"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color }}></div>
            <span className="font-medium">{tool === 'brush' ? 'فرشاة الرسم' : 'الأشكال الهندسية'}</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default ArtCanvas;