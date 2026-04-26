import React, { useRef, useState, useEffect } from 'react';
import Webcam from 'react-webcam';
import { motion } from 'framer-motion';
import { Camera, Download, Undo, Redo, Save, Share } from 'lucide-react';
import { TwitterShareButton, FacebookShareButton } from 'react-share';

interface ArtChallengeCanvasProps {
  challengeId: string;
  onComplete: (score: number) => void;
}

const ArtChallengeCanvas: React.FC<ArtChallengeCanvasProps> = ({ challengeId, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const webcamRef = useRef<Webcam>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<ImageData[]>([]);
  const [historyStep, setHistoryStep] = useState(-1);
  const [showCamera, setShowCamera] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Save initial canvas state
    const initialState = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setHistory([initialState]);
    setHistoryStep(0);
  }, []);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.closePath();
    setIsDrawing(false);

    // Save state to history
    const newState = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const newHistory = history.slice(0, historyStep + 1);
    newHistory.push(newState);
    setHistory(newHistory);
    setHistoryStep(historyStep + 1);
  };

  const undo = () => {
    if (historyStep > 0 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      setHistoryStep(historyStep - 1);
      ctx.putImageData(history[historyStep - 1], 0, 0);
    }
  };

  const redo = () => {
    if (historyStep < history.length - 1 && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      setHistoryStep(historyStep + 1);
      ctx.putImageData(history[historyStep + 1], 0, 0);
    }
  };

  const capturePhoto = () => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot();
      setCapturedImage(imageSrc);
      setShowCamera(false);
    }
  };

  const saveArtwork = () => {
    if (!canvasRef.current) return;
    const link = document.createElement('a');
    link.download = `art-challenge-${challengeId}.png`;
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  const shareArtwork = () => {
    if (!canvasRef.current) return;
    const imageUrl = canvasRef.current.toDataURL();
    // Implement sharing logic
  };

  return (
    <div className="relative">
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-2">
          <button 
            className="btn-secondary"
            onClick={undo}
            disabled={historyStep <= 0}
          >
            <Undo className="w-5 h-5" />
            <span>تراجع</span>
          </button>
          <button 
            className="btn-secondary"
            onClick={redo}
            disabled={historyStep >= history.length - 1}
          >
            <Redo className="w-5 h-5" />
            <span>إعادة</span>
          </button>
          <button 
            className="btn-secondary"
            onClick={() => setShowCamera(!showCamera)}
          >
            <Camera className="w-5 h-5" />
            <span>الكاميرا</span>
          </button>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={saveArtwork}>
            <Download className="w-5 h-5" />
            <span>حفظ</span>
          </button>
          <button className="btn-primary" onClick={shareArtwork}>
            <Share className="w-5 h-5" />
            <span>مشاركة</span>
          </button>
        </div>
      </div>

      {showCamera && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-4 rounded-lg">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="rounded-lg"
            />
            <div className="flex justify-center mt-4">
              <button className="btn-primary" onClick={capturePhoto}>
                <Camera className="w-5 h-5" />
                <span>التقاط صورة</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="border-2 border-dashed border-gray-300 rounded-lg bg-white"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
      />

      {capturedImage && (
        <div className="mt-4">
          <img
            src={capturedImage}
            alt="Captured"
            className="rounded-lg shadow-md"
          />
        </div>
      )}
    </div>
  );
};

export default ArtChallengeCanvas;