import React, { useState, useRef } from 'react';
import { Stage, Layer, Line, Image as KonvaImage } from 'react-konva';
import { HexColorPicker } from 'react-colorful';
import { Palette, Eraser, Undo, Redo, Save, Download } from 'lucide-react';
import useImage from 'use-image';

interface ColoringGameProps {
  imageUrl: string;
  onComplete: (score: number) => void;
}

const ColoringGame: React.FC<ColoringGameProps> = ({ imageUrl, onComplete }) => {
  const [selectedColor, setSelectedColor] = useState('#000000');
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [lines, setLines] = useState<any[]>([]);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');
  const [isDrawing, setIsDrawing] = useState(false);
  const stageRef = useRef<any>(null);
  
  // Load image with crossOrigin set to anonymous
  const [guideImage] = useImage(imageUrl, {
    crossOrigin: 'anonymous'
  });

  const handleMouseDown = (e: any) => {
    setIsDrawing(true);
    const pos = e.target.getStage().getPointerPosition();
    setLines([...lines, { tool, points: [pos.x, pos.y], color: selectedColor }]);
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing) return;

    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    const lastLine = lines[lines.length - 1];
    lastLine.points = lastLine.points.concat([point.x, point.y]);

    setLines([...lines.slice(0, -1), lastLine]);
  };

  const handleMouseUp = () => {
    setIsDrawing(false);
  };

  const handleUndo = () => {
    if (lines.length > 0) {
      setLines(lines.slice(0, -1));
    }
  };

  const handleRedo = () => {
    // Implement redo functionality
  };

  const handleSave = () => {
    if (stageRef.current) {
      try {
        // Create a new canvas with a white background
        const stage = stageRef.current;
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        
        canvas.width = stage.width();
        canvas.height = stage.height();
        
        // Fill with white background
        if (context) {
          context.fillStyle = 'white';
          context.fillRect(0, 0, canvas.width, canvas.height);
        }
        
        // Draw stage content onto the new canvas
        const stageCanvas = stage.toCanvas();
        context?.drawImage(stageCanvas, 0, 0);
        
        // Convert to data URL and trigger download
        const dataUrl = canvas.toDataURL('image/png');
        const link = document.createElement('a');
        link.download = 'coloring-artwork.png';
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Complete the game with score
        onComplete(calculateScore());
      } catch (error) {
        console.error('Failed to save canvas:', error);
        // Still complete the game even if save fails
        onComplete(calculateScore());
      }
    }
  };

  const calculateScore = () => {
    // Simple scoring based on number of strokes and coverage
    return Math.min(100, lines.length * 5);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex gap-2">
          <button
            className={`btn-secondary ${tool === 'brush' && 'bg-primary-100'}`}
            onClick={() => setTool('brush')}
          >
            <Palette className="w-5 h-5" />
            <span>فرشاة</span>
          </button>
          <button
            className={`btn-secondary ${tool === 'eraser' && 'bg-primary-100'}`}
            onClick={() => setTool('eraser')}
          >
            <Eraser className="w-5 h-5" />
            <span>ممحاة</span>
          </button>
          <div className="relative">
            <button
              className="btn-secondary"
              onClick={() => setShowColorPicker(!showColorPicker)}
            >
              <div
                className="w-5 h-5 rounded-full border-2 border-gray-300"
                style={{ backgroundColor: selectedColor }}
              />
              <span>اللون</span>
            </button>
            {showColorPicker && (
              <div className="absolute top-full left-0 mt-2 z-10">
                <HexColorPicker color={selectedColor} onChange={setSelectedColor} />
              </div>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={handleUndo}>
            <Undo className="w-5 h-5" />
            <span>تراجع</span>
          </button>
          <button className="btn-secondary" onClick={handleRedo}>
            <Redo className="w-5 h-5" />
            <span>إعادة</span>
          </button>
          <button className="btn-primary" onClick={handleSave}>
            <Save className="w-5 h-5" />
            <span>حفظ</span>
          </button>
        </div>
      </div>

      <Stage
        width={800}
        height={600}
        onMouseDown={handleMouseDown}
        onMousemove={handleMouseMove}
        onMouseup={handleMouseUp}
        ref={stageRef}
        className="bg-white rounded-lg shadow-inner"
      >
        <Layer>
          {guideImage && (
            <KonvaImage
              image={guideImage}
              width={800}
              height={600}
              opacity={0.3}
            />
          )}
          {lines.map((line, i) => (
            <Line
              key={i}
              points={line.points}
              stroke={line.tool === 'eraser' ? '#ffffff' : line.color}
              strokeWidth={line.tool === 'eraser' ? 20 : 5}
              tension={0.5}
              lineCap="round"
              lineJoin="round"
              globalCompositeOperation={
                line.tool === 'eraser' ? 'destination-out' : 'source-over'
              }
            />
          ))}
        </Layer>
      </Stage>
    </div>
  );
};

export default ColoringGame;