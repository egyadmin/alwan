import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Timer, Award } from 'lucide-react';
import Confetti from 'react-confetti';

interface ColorBubble {
  id: string;
  color: string;
  x: number;
  y: number;
  speed: number;
  size: number;
}

interface ColorBubbleGameProps {
  onComplete: (score: number) => void;
}

const ColorBubbleGame: React.FC<ColorBubbleGameProps> = ({ onComplete }) => {
  const [bubbles, setBubbles] = useState<ColorBubble[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const gameAreaRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>();

  const colors = ['#FF5733', '#33FF57', '#3357FF', '#FF33F5', '#F5FF33'];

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
    if (isActive && gameAreaRef.current) {
      const createBubble = () => {
        const newBubble: ColorBubble = {
          id: Math.random().toString(),
          color: colors[Math.floor(Math.random() * colors.length)],
          x: Math.random() * (gameAreaRef.current?.clientWidth || 600),
          y: gameAreaRef.current?.clientHeight || 400,
          speed: 2 + Math.random() * 2,
          size: 30 + Math.random() * 20,
        };
        setBubbles((prev) => [...prev, newBubble]);
      };

      const interval = setInterval(createBubble, 1000);
      animationFrameRef.current = requestAnimationFrame(animate);

      return () => {
        clearInterval(interval);
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  }, [isActive]);

  const animate = () => {
    setBubbles((prev) =>
      prev
        .map((bubble) => ({
          ...bubble,
          y: bubble.y - bubble.speed,
        }))
        .filter((bubble) => bubble.y + bubble.size > 0)
    );
    animationFrameRef.current = requestAnimationFrame(animate);
  };

  const handleBubblePop = (bubble: ColorBubble) => {
    setBubbles((prev) => prev.filter((b) => b.id !== bubble.id));
    setScore((prev) => prev + 10);
  };

  const handleGameComplete = () => {
    setIsActive(false);
    setShowConfetti(true);
    onComplete(score);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  if (!isActive) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <h2 className="text-2xl font-bold mb-4 title-font">سباق الألوان السحري</h2>
        <p className="text-gray-600 mb-6 body-font">
          اضغط على الفقاعات الملونة قبل أن تختفي! كل فقاعة تمنحك 10 نقاط
        </p>
        <button className="btn-primary" onClick={() => setIsActive(true)}>
          <Star className="w-5 h-5" />
          <span>ابدأ اللعبة</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Timer className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{timeLeft} ثانية</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{score} نقطة</span>
          </div>
        </div>
      </div>

      <div
        ref={gameAreaRef}
        className="relative w-full h-[400px] bg-gray-100 rounded-lg overflow-hidden"
      >
        <AnimatePresence>
          {bubbles.map((bubble) => (
            <motion.div
              key={bubble.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute cursor-pointer"
              style={{
                left: bubble.x,
                top: bubble.y,
                width: bubble.size,
                height: bubble.size,
              }}
              onClick={() => handleBubblePop(bubble)}
            >
              <div
                className="w-full h-full rounded-full"
                style={{ backgroundColor: bubble.color }}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ColorBubbleGame;