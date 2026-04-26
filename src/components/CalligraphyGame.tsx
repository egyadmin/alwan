import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Brush, Undo, Download } from 'lucide-react';

interface CalligraphyGameProps {
  word: string;
  template: string;
  difficulty: string;
  onComplete: () => void;
}

const CalligraphyGame: React.FC<CalligraphyGameProps> = ({
  word,
  template,
  difficulty,
  onComplete,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);
  const [strokes, setStrokes] = useState<Array<{ x: number; y: number; dragging: boolean }>>([]);

  useEffect(() => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        setContext(ctx);
      }
    }
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!context) return;
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    context.beginPath();
    context.moveTo(x, y);
    setIsDrawing(true);
    setStrokes([...strokes, { x, y, dragging: false }]);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !context) return;
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    context.lineTo(x, y);
    context.stroke();
    setStrokes([...strokes, { x, y, dragging: true }]);
  };

  const stopDrawing = () => {
    if (!context) return;
    context.closePath();
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    if (!context || !canvasRef.current) return;
    context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    setStrokes([]);
  };

  const downloadDrawing = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = 'calligraphy.png';
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{word}</h2>
        <div className="flex gap-2">
          <button
            className="btn-secondary"
            onClick={clearCanvas}
          >
            <Undo className="w-5 h-5" />
            <span>مسح</span>
          </button>
          <button
            className="btn-primary"
            onClick={downloadDrawing}
          >
            <Download className="w-5 h-5" />
            <span>حفظ</span>
          </button>
        </div>
      </div>

      <div className="relative">
        <img
          src={template}
          alt="Calligraphy template"
          className="absolute top-0 left-0 w-full h-full object-contain opacity-20 pointer-events-none"
        />
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          className="border border-gray-200 rounded-lg cursor-crosshair bg-white"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
        />
      </div>

      <div className="mt-4">
        <button
          className="btn-primary w-full"
          onClick={onComplete}
        >
          <Brush className="w-5 h-5" />
          <span>إكمال الخط</span>
        </button>
      </div>
    </div>
  );
};

export default CalligraphyGame;