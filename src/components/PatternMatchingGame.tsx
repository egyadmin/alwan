import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, Timer, Award, Target, Eye, EyeOff, Sparkles } from 'lucide-react';
import Confetti from 'react-confetti';
import { useGameAudio } from '../hooks/useGameAudio';

interface Pattern {
  id: string;
  imageUrl: string;
  isTarget?: boolean;
  isFound?: boolean;
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
}

interface PatternMatchingGameProps {
  onComplete: (score: number) => void;
}

const PatternMatchingGame: React.FC<PatternMatchingGameProps> = ({ onComplete }) => {
  const [patterns, setPatterns] = useState<Pattern[]>([]);
  const [targetPattern, setTargetPattern] = useState<Pattern | null>(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [searchPosition, setSearchPosition] = useState({ x: 0, y: 0 });
  const [foundPatterns, setFoundPatterns] = useState<string[]>([]);
  const [streak, setStreak] = useState(0);
  const [showSpotlight, setShowSpotlight] = useState(true);
  const { playSound } = useGameAudio('memory');

  // Islamic patterns and geometric designs - verified working URLs
  const patternImages = [
    '/assets/stickers/sticker_flower1_1777143689874.png',
    '/assets/stickers/sticker_circle1_1777143733641.png',
    '/assets/stickers/sticker_square1_1777143749396.png',
    '/assets/stickers/sticker_triangle1_1777143761493.png',
    '/assets/stickers/sticker_letter1_1777143774864.png',
    '/assets/stickers/sticker_word1_1777143801367.png'
  ];

  useEffect(() => {
    if (isActive) {
      initializeGame();
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isActive]);

  useEffect(() => {
    if (timeLeft === 0) {
      handleGameComplete();
    }
  }, [timeLeft]);

  const initializeGame = () => {
    const gridSize = 5;
    const cellSize = 80;
    const padding = 10;
    const newPatterns: Pattern[] = [];

    for (let i = 0; i < 15; i++) {
      const imageUrl = patternImages[Math.floor(Math.random() * patternImages.length)];
      const row = Math.floor(i / gridSize);
      const col = i % gridSize;
      
      newPatterns.push({
        id: `pattern-${i}`,
        imageUrl,
        x: col * (cellSize + padding) + padding,
        y: row * (cellSize + padding) + padding,
        isFound: false,
        rotation: Math.random() * 360,
        scale: 1
      });
    }

    const targetIndex = Math.floor(Math.random() * newPatterns.length);
    const target = { ...newPatterns[targetIndex], isTarget: true };
    newPatterns[targetIndex] = target;
    setTargetPattern(target);
    setPatterns(newPatterns);
    setFoundPatterns([]);
    setStreak(0);
  };

  const handlePatternClick = (pattern: Pattern) => {
    if (!pattern.isFound) {
      if (pattern.isTarget) {
        playSound('success');
        const newFoundPatterns = [...foundPatterns, pattern.id];
        setFoundPatterns(newFoundPatterns);
        
        const streakBonus = Math.floor(streak * 0.5 * 100);
        const timeBonus = Math.floor((timeLeft / 60) * 50);
        const totalPoints = 100 + streakBonus + timeBonus;
        
        setScore(score + totalPoints);
        setStreak(streak + 1);
        setShowConfetti(true);
        
        // Animate the found pattern
        setPatterns(patterns.map(p => 
          p.id === pattern.id 
            ? { ...p, scale: 1.2 }
            : p
        ));
        
        setTimeout(() => {
          setShowConfetti(false);
          const remainingPatterns = patterns.filter(p => !newFoundPatterns.includes(p.id));
          if (remainingPatterns.length > 0) {
            const newTargetIndex = Math.floor(Math.random() * remainingPatterns.length);
            const newTarget = { ...remainingPatterns[newTargetIndex], isTarget: true };
            setPatterns(patterns.map(p => 
              p.id === remainingPatterns[newTargetIndex].id ? newTarget : { ...p, isTarget: false }
            ));
            setTargetPattern(newTarget);
          } else {
            handleGameComplete();
          }
        }, 1000);
      } else {
        playSound('fail');
        setScore(Math.max(0, score - 20));
        setStreak(0);
        
        // Shake effect for wrong pattern
        setPatterns(patterns.map(p => 
          p.id === pattern.id 
            ? { ...p, scale: 0.9 }
            : p
        ));
        
        setTimeout(() => {
          setPatterns(patterns.map(p => 
            p.id === pattern.id 
              ? { ...p, scale: 1 }
              : p
          ));
        }, 200);
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSearchPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const handleGameComplete = () => {
    setIsActive(false);
    setShowConfetti(true);
    playSound('complete');
    onComplete(score);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  if (!isActive) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 text-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 title-font">صياد الأنماط</h2>
          <p className="text-gray-600 mb-6 body-font">
            ابحث عن النمط المطابق باستخدام المصباح السحري! كل نمط صحيح يمنحك 100 نقطة
            <br />
            احصل على نقاط إضافية للتتابع المستمر وسرعة الإكمال!
          </p>
          <motion.button 
            className="btn-primary"
            onClick={() => {
              setIsActive(true);
              playSound('click');
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Search className="w-5 h-5" />
            <span>ابدأ البحث</span>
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
            animate={{ scale: timeLeft <= 10 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: timeLeft <= 10 ? Infinity : 0, duration: 0.5 }}
          >
            <Timer className="w-5 h-5 text-primary-500" />
            <span className={`font-bold ${timeLeft <= 10 ? 'text-red-500' : ''}`}>
              {timeLeft} ثانية
            </span>
          </motion.div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{score} نقطة</span>
          </div>
          {streak > 1 && (
            <motion.div 
              className="flex items-center gap-2 bg-secondary-100 text-secondary-700 px-4 py-2 rounded-xl"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
            >
              <Award className="w-5 h-5 text-secondary-500" />
              <span className="font-bold">× {streak}</span>
            </motion.div>
          )}
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowSpotlight(!showSpotlight)}
        >
          {showSpotlight ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
          <span className="hidden md:inline">
            {showSpotlight ? 'إخفاء المصباح' : 'إظهار المصباح'}
          </span>
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <motion.div 
          className="w-full md:w-48 h-48 bg-gray-100 rounded-xl overflow-hidden shadow-inner"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {targetPattern && (
            <div className="relative w-full h-full">
              <motion.img
                src={targetPattern.imageUrl}
                alt="النمط المطلوب"
                className="w-full h-full object-cover"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <motion.div 
                className="absolute top-2 right-2"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Target className="w-6 h-6 text-primary-500" />
              </motion.div>
              <div className="absolute bottom-2 right-2 text-white text-sm">
                <span>النمط المطلوب</span>
              </div>
            </div>
          )}
        </motion.div>

        <div
          className="relative flex-1 h-[500px] bg-gray-900 rounded-xl overflow-hidden cursor-none"
          onMouseMove={handleMouseMove}
        >
          <div className="absolute inset-0 bg-black opacity-95" />

          {showSpotlight && (
            <motion.div
              className="absolute pointer-events-none"
              style={{
                left: `${searchPosition.x}px`,
                top: `${searchPosition.y}px`,
                width: '200px',
                height: '200px',
                background: 'radial-gradient(circle, transparent, transparent 50%, rgba(0,0,0,1) 70%)',
                transform: 'translate(-50%, -50%)',
                mixBlendMode: 'destination-out',
              }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Search 
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white opacity-50"
                style={{ mixBlendMode: 'difference' }}
              />
            </motion.div>
          )}

          <AnimatePresence>
            {patterns.map((pattern) => (
              <motion.div
                key={pattern.id}
                className={`absolute w-20 h-20 ${
                  foundPatterns.includes(pattern.id) ? 'opacity-50' : ''
                }`}
                style={{ left: pattern.x, top: pattern.y }}
                onClick={() => handlePatternClick(pattern)}
                initial={{ scale: 0, rotate: pattern.rotation }}
                animate={{ 
                  scale: pattern.scale || 1,
                  rotate: pattern.rotation,
                }}
                exit={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={pattern.imageUrl}
                  alt="نمط زخرفي"
                  className="w-full h-full object-cover rounded-xl shadow-md"
                />
                {foundPatterns.includes(pattern.id) && (
                  <motion.div 
                    className="absolute inset-0 bg-white/50 rounded-xl flex items-center justify-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <Sparkles className="w-6 h-6 text-primary-500" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default PatternMatchingGame;