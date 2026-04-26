import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Star, Book, Award, Flag, Heart, Map, Compass, Palette, Brush } from 'lucide-react';
import Confetti from 'react-confetti';
import { heritageQuestions } from '../data/heritageQuestions';
import ArtCanvas from './ArtCanvas';
import ColorMixingGame from './ColorMixingGame';
import PatternMatchingGame from './PatternMatchingGame';
import { useGameAudio } from '../hooks/useGameAudio';

interface HeritageQuizProps {
  locationId: string;
  timeLimit: number;
  onComplete: (score: number) => void;
  onSkip: () => void;
}

const HeritageQuiz: React.FC<HeritageQuizProps> = ({
  locationId = 'madain-saleh',
  timeLimit,
  onComplete,
  onSkip,
}) => {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [showConfetti, setShowConfetti] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#8B4513');
  const [streak, setStreak] = useState(0);
  const { playSound } = useGameAudio('art');

  const challenges = heritageQuestions[locationId as keyof typeof heritageQuestions] || heritageQuestions['madain-saleh'];

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else if (timeLeft === 0) {
      handleComplete();
    }
  }, [timeLeft, isActive]);

  const handleStart = () => {
    setIsActive(true);
    playSound('click');
  };

  const handleChallengeComplete = (challengeScore: number) => {
    const timeBonus = Math.floor((timeLeft / timeLimit) * 50);
    const streakBonus = Math.floor(streak * 0.5 * 50);
    const totalScore = challengeScore + timeBonus + streakBonus;
    
    setScore(score + totalScore);
    setStreak(streak + 1);
    setShowConfetti(true);
    playSound('complete');
    
    setTimeout(() => {
      setShowConfetti(false);
      if (currentChallenge < challenges.length - 1) {
        setCurrentChallenge(currentChallenge + 1);
      } else {
        handleComplete();
      }
    }, 2000);
  };

  const handleComplete = () => {
    setIsActive(false);
    setShowConfetti(true);
    onComplete(score);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const getLocationTitle = (locationId: string) => {
    switch (locationId) {
      case 'madain-saleh':
        return 'مدائن صالح';
      case 'historic-jeddah':
        return 'جدة التاريخية';
      case 'hail-rock-art':
        return 'نقوش حائل';
      case 'diriyah':
        return 'الدرعية التاريخية';
      default:
        return 'التراث السعودي';
    }
  };

  const renderChallenge = (challenge: any) => {
    switch (challenge.type) {
      case 'pattern-drawing':
      case 'rock-carving':
      case 'animal-drawing':
        return (
          <ArtCanvas
            tool="brush"
            color={selectedColor}
            onUpdate={(evaluation) => {
              const totalScore = Object.values(evaluation).reduce((a, b) => a + b, 0) / 4;
              if (totalScore >= 80) {
                handleChallengeComplete(challenge.points);
              }
            }}
          />
        );
      case 'color-matching':
        return (
          <ColorMixingGame
            onComplete={(score) => handleChallengeComplete(score)}
          />
        );
      case 'architectural-design':
        return (
          <PatternMatchingGame
            onComplete={(score) => handleChallengeComplete(score)}
          />
        );
      default:
        return null;
    }
  };

  if (!isActive) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 title-font">تحديات {getLocationTitle(locationId)} الفنية</h2>
          <p className="text-gray-600 mb-6 body-font">
            اختبر مهاراتك الفنية في {challenges.length} تحديات إبداعية
          </p>
          <motion.button 
            className="btn-primary"
            onClick={handleStart}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Palette className="w-5 h-5" />
            <span>ابدأ التحديات</span>
          </motion.button>
        </motion.div>
      </div>
    );
  }

  const currentArtChallenge = challenges[currentChallenge];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <motion.div 
            className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg"
            animate={{ scale: timeLeft <= 10 ? [1, 1.1, 1] : 1 }}
            transition={{ repeat: timeLeft <= 10 ? Infinity : 0, duration: 0.5 }}
          >
            <Timer className="w-5 h-5 text-primary-500" />
            <span className={`font-bold ${timeLeft <= 10 ? 'text-red-500' : ''}`}>
              {formatTime(timeLeft)}
            </span>
          </motion.div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{score} نقطة</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Flag className="w-5 h-5 text-primary-500" />
            <span className="font-bold">تحدي {currentChallenge + 1} من {challenges.length}</span>
          </div>
          {streak > 1 && (
            <motion.div 
              className="flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring" }}
            >
              <Award className="w-5 h-5" />
              <span className="font-bold">× {streak}</span>
            </motion.div>
          )}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentChallenge}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="mb-8"
        >
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-3">
              <motion.div 
                className="bg-gray-50 rounded-lg p-4"
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                <h3 className="text-lg font-semibold mb-2 title-font">{currentArtChallenge.title}</h3>
                <p className="text-gray-600 text-sm mb-4 body-font">{currentArtChallenge.description}</p>
                
                <h4 className="font-semibold mb-2 title-font">المتطلبات:</h4>
                <ul className="space-y-2">
                  {currentArtChallenge.requirements.map((req: string, index: number) => (
                    <motion.li 
                      key={index} 
                      className="flex items-center gap-2 text-sm"
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                    >
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full" />
                      <span className="text-gray-600 body-font">{req}</span>
                    </motion.li>
                  ))}
                </ul>

                {currentArtChallenge.colors && (
                  <motion.div 
                    className="mt-4"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <h4 className="font-semibold mb-2 title-font">الألوان المتاحة:</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {currentArtChallenge.colors.map((color: string, index: number) => (
                        <motion.button
                          key={color}
                          className={`w-8 h-8 rounded-full border-2 ${
                            selectedColor === color ? 'border-primary-500' : 'border-transparent'
                          }`}
                          style={{ backgroundColor: color }}
                          onClick={() => setSelectedColor(color)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.6 + index * 0.1 }}
                        />
                      ))}
                    </div>
                  </motion.div>
                )}

                {currentArtChallenge.template && (
                  <motion.div 
                    className="mt-4"
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7 }}
                  >
                    <h4 className="font-semibold mb-2 title-font">النموذج المرجعي:</h4>
                    <img
                      src={currentArtChallenge.template}
                      alt="نموذج مرجعي"
                      className="w-full rounded-lg shadow-md"
                    />
                  </motion.div>
                )}
              </motion.div>
            </div>

            <div className="col-span-9">
              <motion.div 
                className="bg-white rounded-lg border-2 border-dashed border-gray-300 p-4"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {renderChallenge(currentArtChallenge)}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-6 flex justify-between">
        <button
          className="btn-secondary"
          onClick={() => {
            playSound('click');
            onSkip();
          }}
        >
          تخطي التحدي
        </button>
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Timer className="w-4 h-4" />
          <span>الوقت المتبقي: {formatTime(timeLeft)}</span>
        </div>
      </div>
    </div>
  );
};

export default HeritageQuiz;