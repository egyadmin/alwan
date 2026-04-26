import React, { useRef, useState, useEffect } from 'react';
import { Stage, Layer, Line, Circle, Rect, Shape, Group } from 'react-konva';
import Konva from 'konva';
import { motion } from 'framer-motion';
import paper from 'paper';

interface Point {
  x: number;
  y: number;
}

interface PatternCanvasProps {
  tool: string;
  color: string;
  brushSize: number;
  opacity: number;
  patternType: 'geometric' | 'nabataean';
  onUpdate?: () => void;
}

const PatternCanvas: React.FC<PatternCanvasProps> = ({
  tool,
  color,
  brushSize,
  opacity,
  patternType,
  onUpdate
}) => {
  const [lines, setLines] = useState<any[]>([]);
  const [shapes, setShapes] = useState<any[]>([]);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPoints, setCurrentPoints] = useState<Point[]>([]);
  const [selectedShape, setSelectedShape] = useState<any>(null);
  const [history, setHistory] = useState<any[]>([]);
  const [historyStep, setHistoryStep] = useState(-1);
  const [grid, setGrid] = useState<any[]>([]);
  const [symmetryLines, setSymmetryLines] = useState<any[]>([]);
  const [showGuides, setShowGuides] = useState(true);
  const [snapToGrid, setSnapToGrid] = useState(true);
  const [rotationAngle, setRotationAngle] = useState(45);
  const [patternRepeat, setPatternRepeat] = useState(4);
  const stageRef = useRef<any>(null);
  const layerRef = useRef<any>(null);

  useEffect(() => {
    paper.setup(document.createElement('canvas'));
    createGrid();
    createSymmetryGuides();
  }, [patternType]);

  const createGrid = () => {
    const gridLines = [];
    const spacing = patternType === 'geometric' ? 30 : 40;
    const width = 600;
    const height = 600;

    // Create grid based on pattern type
    if (patternType === 'geometric') {
      // Islamic geometric pattern grid (60° angles)
      for (let i = 0; i <= width; i += spacing) {
        // Vertical lines
        gridLines.push({
          points: [i, 0, i, height],
          stroke: '#ddd',
          strokeWidth: 0.5,
        });
        
        // 60° diagonal lines
        gridLines.push({
          points: [
            i, 0,
            i + spacing * Math.cos(Math.PI / 3),
            spacing * Math.sin(Math.PI / 3)
          ],
          stroke: '#ddd',
          strokeWidth: 0.5,
        });
      }
    } else {
      // Nabataean art grid (regular grid)
      for (let i = 0; i <= width; i += spacing) {
        gridLines.push({
          points: [i, 0, i, height],
          stroke: '#ddd',
          strokeWidth: 0.5,
        });
      }
      for (let i = 0; i <= height; i += spacing) {
        gridLines.push({
          points: [0, i, width, i],
          stroke: '#ddd',
          strokeWidth: 0.5,
        });
      }
    }

    setGrid(gridLines);
  };

  const createSymmetryGuides = () => {
    const width = 600;
    const height = 600;
    const guides = [];

    if (patternType === 'geometric') {
      // Islamic geometric pattern guides
      for (let i = 0; i < patternRepeat; i++) {
        const angle = (i * 360) / patternRepeat;
        const radians = (angle * Math.PI) / 180;
        guides.push({
          points: [
            width / 2,
            height / 2,
            width / 2 + Math.cos(radians) * width,
            height / 2 + Math.sin(radians) * height,
          ],
          stroke: '#f38d1c',
          strokeWidth: 1,
          dash: [5, 5],
        });
      }
    } else {
      // Nabataean art guides
      guides.push(
        {
          points: [width / 2, 0, width / 2, height],
          stroke: '#f38d1c',
          strokeWidth: 1,
          dash: [5, 5],
        },
        {
          points: [0, height / 2, width, height / 2],
          stroke: '#f38d1c',
          strokeWidth: 1,
          dash: [5, 5],
        }
      );
    }

    setSymmetryLines(guides);
  };

  const snapToAngle = (point: Point, center: Point) => {
    if (!snapToGrid) return point;

    const dx = point.x - center.x;
    const dy = point.y - center.y;
    const angle = Math.atan2(dy, dx);
    const snappedAngle = Math.round(angle / (Math.PI / patternRepeat)) * (Math.PI / patternRepeat);
    const distance = Math.sqrt(dx * dx + dy * dy);

    return {
      x: center.x + distance * Math.cos(snappedAngle),
      y: center.y + distance * Math.sin(snappedAngle),
    };
  };

  const handleMouseDown = (e: any) => {
    setIsDrawing(true);
    const pos = e.target.getStage().getPointerPosition();
    const snappedPos = snapToGrid ? snapToAngle(pos, { x: 300, y: 300 }) : pos;
    setCurrentPoints([snappedPos]);

    if (tool === 'brush') {
      const newLine = {
        tool: 'brush',
        points: [snappedPos.x, snappedPos.y],
        color,
        brushSize,
        opacity,
      };
      setLines([...lines, newLine]);
    }
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing) return;

    const stage = e.target.getStage();
    const pos = stage.getPointerPosition();
    const snappedPos = snapToGrid ? snapToAngle(pos, { x: 300, y: 300 }) : pos;

    if (tool === 'brush') {
      const lastLine = lines[lines.length - 1];
      lastLine.points = lastLine.points.concat([snappedPos.x, snappedPos.y]);
      setLines([...lines.slice(0, -1), lastLine]);
    } else {
      setCurrentPoints([currentPoints[0], snappedPos]);
    }
  };

  const handleMouseUp = () => {
    setIsDrawing(false);

    if (tool !== 'brush' && currentPoints.length === 2) {
      const [start, end] = currentPoints;
      const newShape = createShape(start, end);
      if (newShape) {
        const repeatedShapes = createRepeatedPattern(newShape);
        setShapes([...shapes, ...repeatedShapes]);
        addToHistory({ lines, shapes: [...shapes, ...repeatedShapes] });
      }
    } else if (tool === 'brush') {
      addToHistory({ lines, shapes });
    }

    setCurrentPoints([]);
    if (onUpdate) onUpdate();
  };

  const createShape = (start: Point, end: Point) => {
    const width = Math.abs(end.x - start.x);
    const height = Math.abs(end.y - start.y);
    const x = Math.min(start.x, end.x);
    const y = Math.min(start.y, end.y);

    switch (tool) {
      case 'square':
        return {
          type: 'square',
          x,
          y,
          width,
          height,
          fill: color,
          opacity,
        };
      case 'circle':
        return {
          type: 'circle',
          x: x + width / 2,
          y: y + height / 2,
          radius: Math.max(width, height) / 2,
          fill: color,
          opacity,
        };
      case 'star':
        return {
          type: 'star',
          x: x + width / 2,
          y: y + height / 2,
          outerRadius: Math.max(width, height) / 2,
          innerRadius: Math.max(width, height) / 4,
          points: patternType === 'geometric' ? 8 : 5,
          fill: color,
          opacity,
        };
      default:
        return null;
    }
  };

  const createRepeatedPattern = (shape: any) => {
    if (!shape) return [];

    const repeatedShapes = [shape];
    const centerX = 300;
    const centerY = 300;

    if (patternType === 'geometric') {
      // Create rotational symmetry
      for (let i = 1; i < patternRepeat; i++) {
        const angle = (i * 360) / patternRepeat;
        const rotatedShape = {
          ...shape,
          rotation: angle,
          x: centerX + (shape.x - centerX) * Math.cos((angle * Math.PI) / 180) -
             (shape.y - centerY) * Math.sin((angle * Math.PI) / 180),
          y: centerY + (shape.x - centerX) * Math.sin((angle * Math.PI) / 180) +
             (shape.y - centerY) * Math.cos((angle * Math.PI) / 180),
        };
        repeatedShapes.push(rotatedShape);
      }
    } else {
      // Create mirror symmetry for Nabataean patterns
      repeatedShapes.push({
        ...shape,
        x: 600 - shape.x - (shape.width || 0),
      });
      repeatedShapes.push({
        ...shape,
        y: 600 - shape.y - (shape.height || 0),
      });
      repeatedShapes.push({
        ...shape,
        x: 600 - shape.x - (shape.width || 0),
        y: 600 - shape.y - (shape.height || 0),
      });
    }

    return repeatedShapes;
  };

  const addToHistory = (state: any) => {
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(state);
    setHistory(newHistory);
    setHistoryStep(newHistory.length - 1);
  };

  return (
    <Stage
      width={600}
      height={600}
      ref={stageRef}
      onMouseDown={handleMouseDown}
      onMousemove={handleMouseMove}
      onMouseup={handleMouseUp}
      onMouseleave={handleMouseUp}
      className="bg-white rounded-lg shadow-inner"
    >
      <Layer ref={layerRef}>
        {showGuides && (
          <>
            {grid.map((line, i) => (
              <Line key={`grid-${i}`} {...line} />
            ))}
            {symmetryLines.map((line, i) => (
              <Line key={`symmetry-${i}`} {...line} />
            ))}
          </>
        )}

        {lines.map((line, i) => (
          <Line
            key={`line-${i}`}
            points={line.points}
            stroke={line.color}
            strokeWidth={line.brushSize}
            opacity={line.opacity}
            tension={0.5}
            lineCap="round"
            lineJoin="round"
          />
        ))}

        {shapes.map((shape, i) => {
          const ShapeComponent = shape.type === 'circle' ? Circle :
                               shape.type === 'star' ? Shape :
                               Rect;

          return (
            <Group key={`shape-${i}`}>
              <ShapeComponent
                {...shape}
                draggable={!snapToGrid}
                onClick={() => setSelectedShape(shape)}
                onTransformEnd={(e) => {
                  const node = e.target;
                  const scaleX = node.scaleX();
                  const scaleY = node.scaleY();
                  
                  node.scaleX(1);
                  node.scaleY(1);
                  
                  const updatedShapes = shapes.map(s =>
                    s === selectedShape
                      ? {
                          ...s,
                          x: node.x(),
                          y: node.y(),
                          width: node.width() * scaleX,
                          height: node.height() * scaleY,
                          rotation: node.rotation(),
                        }
                      : s
                  );
                  
                  setShapes(updatedShapes);
                  addToHistory({ lines, shapes: updatedShapes });
                }}
              />
              {shape === selectedShape && !snapToGrid && (
                <Konva.Transformer
                  node={layerRef.current?.findOne(`#shape-${i}`)}
                  rotateEnabled={true}
                  enabledAnchors={['top-left', 'top-right', 'bottom-left', 'bottom-right']}
                />
              )}
            </Group>
          );
        })}

        {isDrawing && currentPoints.length === 2 && tool !== 'brush' && (
          <Group>
            {createShape(currentPoints[0], currentPoints[1])}
          </Group>
        )}
      </Layer>
    </Stage>
  );
};

export default PatternCanvas;