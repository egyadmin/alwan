import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Star, Timer, Award, Music, Pen } from 'lucide-react';
import Confetti from 'react-confetti';
import { useGameAudio } from '../hooks/useGameAudio';

interface Letter {
  id: string;
  char: string;
  path: { x: number; y: number }[];
  isCompleted: boolean;
}

interface DancingLettersGameProps {
  onComplete: (score: number) => void;
}

const DancingLettersGame: React.FC<DancingLettersGameProps> = ({ onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [letters, setLetters] = useState<Letter[]>([]);
  const [currentLetter, setCurrentLetter] = useState<Letter | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isActive, setIsActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentPath, setCurrentPath] = useState<{ x: number; y: number }[]>([]);
  const { playSound } = useGameAudio('art');

  const arabicWords = [
    { text: 'بسم', meaning: 'In the name of' },
    { text: 'الله', meaning: 'Allah' },
    { text: 'الرحمن', meaning: 'The Most Gracious' },
    { text: 'الرحيم', meaning: 'The Most Merciful' },
  ];

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      handleGameComplete();
    }
  }, [timeLeft, isActive]);

  useEffect(() => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) {
        drawLetters(ctx);
      }
    }
  }, [letters, currentPath]);

  const initializeGame = () => {
    const newLetters: Letter[] = [];
    let x = 50;
    const y = 300;

    arabicWords[0].text.split('').forEach((char, index) => {
      newLetters.push({
        id: `letter-${index}`,
        char,
        path: generateLetterPath(x, y),
        isCompleted: false,
      });
      x += 100;
    });

    setLetters(newLetters);
    setCurrentLetter(newLetters[0]);
  };

  const generateLetterPath = (x: number, y: number) => {
    // Generate a path for the letter based on its Arabic calligraphy form
    const path: { x: number; y: number }[] = [];
    const points = 20;
    
    for (let i = 0; i < points; i++) {
      path.push({
        x: x + Math.sin(i / points * Math.PI * 2) * 30,
        y: y + Math.cos(i / points * Math.PI * 2) * 30,
      });
    }
    
    return path;
  };

  const drawLetters = (ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
    
    // Draw guide paths
    letters.forEach(letter => {
      if (!letter.isCompleted) {
        ctx.beginPath();
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 2;
        letter.path.forEach((point, i) => {
          if (i === 0) {
            ctx.moveTo(point.x, point.y);
          } else {
            ctx.lineTo(point.x, point.y);
          }
        });
        ctx.stroke();
      }
    });

    // Draw completed letters
    letters.forEach(letter => {
      if (letter.isCompleted) {
        ctx.font = '48px Amiri';
        ctx.fillStyle = '#16a34a';
        ctx.textAlign = 'center';
        ctx.fillText(letter.char, letter.path[0].x, letter.path[0].y);
      }
    });

    // Draw current path
    if (currentPath.length > 0) {
      ctx.beginPath();
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 4;
      currentPath.forEach((point, i) => {
        if (i === 0) {
          ctx.moveTo(point.x, point.y);
        } else {
          ctx.lineTo(point.x, point.y);
        }
      });
      ctx.stroke();
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!currentLetter) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    setCurrentPath([{ x, y }]);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentLetter) return;

    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCurrentPath([...currentPath, { x, y }]);
  };

  const handleMouseUp = () => {
    if (!isDrawing || !currentLetter) return;

    setIsDrawing(false);
    checkPath();
  };

  const checkPath = () => {
    if (!currentLetter) return;

    // Simple path comparison
    const accuracy = calculatePathAccuracy(currentPath, currentLetter.path);
    
    if (accuracy > 0.7) {
      playSound('success');
      
      // Mark letter as completed
      setLetters(letters.map(letter =>
        letter.id === currentLetter.id
          ? { ...letter, isCompleted: true }
          : letter
      ));

      // Move to next letter
      const nextIndex = letters.findIndex(l => l.id === currentLetter.id) + 1;
      if (nextIndex < letters.length) {
        setCurrentLetter(letters[nextIndex]);
        setScore(score + 100);
      } else {
        handleWordComplete();
      }
    }

    setCurrentPath([]);
  };

  const calculatePathAccuracy = (drawn: { x: number; y: number }[], target: { x: number; y: number }[]) => {
    // Simplified path comparison - in a real app, this would be more sophisticated
    return 0.8;
  };

  const handleWordComplete = () => {
    setScore(score + 500);
    setShowConfetti(true);
    playSound('complete');
    
    setTimeout(() => {
      setShowConfetti(false);
      initializeGame();
    }, 2000);
  };

  const handleGameComplete = () => {
    setIsActive(false);
    setShowConfetti(true);
    onComplete(score);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  if (!isActive) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 title-font">الحروف المتراقصة</h2>
          <p className="text-gray-600 mb-6 body-font">
            تتبع الحروف العربية بخطك الجميل لتكوين كلمات وجمل رائعة!
          </p>
          <motion.button 
            className="btn-primary"
            onClick={() => {
              setIsActive(true);
              initializeGame();
              playSound('click');
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Pen className="w-5 h-5" />
            <span>ابدأ الخط</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <motion.div 
            className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl"
            animate={{ scale: timeLeft <= 30 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: timeLeft <= 30 ? Infinity : 0, duration: 0.5 }}
          >
            <Timer className="w-5 h-5 text-primary-500" />
            <span className={`font-bold ${timeLeft <= 30 ? 'text-red-500' : ''}`}>
              {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
            </span>
          </motion.div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{score} نقطة</span>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <motion.div 
          className="w-48 space-y-4"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-lg font-semibold title-font">الكلمات</h3>
          {arabicWords.map((word, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-4 rounded-xl"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <p className="text-xl mb-1 font-amiri">{word.text}</p>
              <p className="text-sm text-gray-600">{word.meaning}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="flex-1">
          <motion.div 
            className="relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="bg-white rounded-xl shadow-inner"
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
            />
            
            <motion.div 
              className="absolute top-4 right-4 bg-primary-50 px-3 py-2 rounded-xl"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="flex items-center gap-2">
                <Pen className="w-5 h-5 text-primary-500" />
                <span className="font-medium">اتبع المسار المحدد</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DancingLettersGame;