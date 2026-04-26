import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, Star, Timer, Award, Droplet, Check } from 'lucide-react';
import Confetti from 'react-confetti';
import { useGameAudio } from '../hooks/useGameAudio';

interface ColorTarget {
  color: string;
  name: string;
  mixed: boolean;
}

interface ColorMixingGameProps {
  onComplete: (score: number) => void;
}

const ColorMixingGame: React.FC<ColorMixingGameProps> = ({ onComplete }) => {
  const [primaryColors, setPrimaryColors] = useState({
    red: '#FF0000',
    yellow: '#FFFF00',
    blue: '#0000FF',
    green: '#16a34a',
    gold: '#eab308',
  });
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [mixedColor, setMixedColor] = useState('#FFFFFF');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isActive, setIsActive] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [targetColors, setTargetColors] = useState<ColorTarget[]>([
    { color: '#FF7F00', name: 'برتقالي', mixed: false },
    { color: '#00FF00', name: 'أخضر', mixed: false },
    { color: '#800080', name: 'بنفسجي', mixed: false },
    { color: '#8B4513', name: 'بني', mixed: false },
    { color: '#228B22', name: 'أخضر غامق', mixed: false },
  ]);
  const { playSound } = useGameAudio('art');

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

  const mixColors = (colors: string[]) => {
    if (colors.length === 0) return '#FFFFFF';
    if (colors.length === 1) return colors[0];

    // Simple color mixing simulation
    const rgbColors = colors.map(color => {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      return [r, g, b];
    });

    const mixed = rgbColors.reduce((acc, curr) => [
      (acc[0] + curr[0]) / 2,
      (acc[1] + curr[1]) / 2,
      (acc[2] + curr[2]) / 2,
    ]);

    return `#${Math.round(mixed[0]).toString(16).padStart(2, '0')}${
      Math.round(mixed[1]).toString(16).padStart(2, '0')}${
      Math.round(mixed[2]).toString(16).padStart(2, '0')}`;
  };

  const handleColorSelect = (color: string) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter(c => c !== color));
    } else if (selectedColors.length < 2) {
      setSelectedColors([...selectedColors, color]);
    }
  };

  const handleMixColors = () => {
    if (selectedColors.length < 2) return;

    const mixed = mixColors(selectedColors);
    setMixedColor(mixed);

    // Check if mixed color matches any target
    const matchedTarget = targetColors.find(target => 
      !target.mixed && isColorSimilar(mixed, target.color)
    );

    if (matchedTarget) {
      setTargetColors(targetColors.map(target =>
        target.color === matchedTarget.color ? { ...target, mixed: true } : target
      ));
      setScore(score + 100);
      setShowConfetti(true);
      playSound('success');
      setTimeout(() => setShowConfetti(false), 1000);
      
      // Check if all targets are mixed
      const allMixed = targetColors.every(target => 
        target.color === matchedTarget.color ? true : target.mixed
      );
      
      if (allMixed) {
        setTimeout(() => handleGameComplete(), 1500);
      }
    }

    setSelectedColors([]);
  };

  const isColorSimilar = (color1: string, color2: string) => {
    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);
    const threshold = 30;

    return Math.abs(rgb1.r - rgb2.r) < threshold &&
           Math.abs(rgb1.g - rgb2.g) < threshold &&
           Math.abs(rgb1.b - rgb2.b) < threshold;
  };

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return { r, g, b };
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
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-2xl font-bold mb-4 title-font">مزج الألوان السحري</h2>
          <p className="text-gray-600 mb-6 body-font">
            اخلط الألوان الأساسية لإنشاء ألوان جديدة وجميلة!
            <br />
            حاول إنشاء جميع الألوان المطلوبة قبل انتهاء الوقت.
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
            <Palette className="w-5 h-5" />
            <span>ابدأ اللعبة</span>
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

      <div className="grid grid-cols-2 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4 title-font">الألوان المطلوبة</h3>
          <div className="space-y-4">
            {targetColors.map((target, index) => (
              <motion.div 
                key={index} 
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div
                  className="w-12 h-12 rounded-full"
                  style={{ backgroundColor: target.color }}
                />
                <span className="font-medium">{target.name}</span>
                {target.mixed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    className="ml-auto"
                  >
                    <Check className="w-6 h-6 text-green-500" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div 
            className="mt-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-lg font-semibold mb-4 title-font">الألوان الأساسية</h3>
            <div className="grid grid-cols-3 gap-4">
              {Object.entries(primaryColors).map(([key, color]) => (
                <motion.button
                  key={key}
                  onClick={() => handleColorSelect(color)}
                  className={`w-full h-20 rounded-xl transition-transform ${
                    selectedColors.includes(color) ? 'scale-95 ring-2 ring-primary-500' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: color }}
                  whileHover={{ scale: selectedColors.includes(color) ? 0.95 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                />
              ))}
            </div>
          </motion.div>

          {selectedColors.length > 0 && (
            <motion.div 
              className="mt-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <button
                className="btn-primary w-full"
                onClick={handleMixColors}
                disabled={selectedColors.length < 2}
              >
                <Droplet className="w-5 h-5" />
                <span>مزج الألوان</span>
              </button>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-semibold mb-4 title-font">اللون المخلوط</h3>
          <motion.div
            className="w-full h-64 rounded-xl shadow-inner"
            style={{ backgroundColor: mixedColor }}
            animate={{ 
              boxShadow: mixedColor !== '#FFFFFF' 
                ? ['0 0 10px rgba(0,0,0,0.1)', '0 0 20px rgba(0,0,0,0.2)', '0 0 10px rgba(0,0,0,0.1)'] 
                : '0 0 10px rgba(0,0,0,0.1)' 
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          
          <div className="mt-4 bg-gray-50 p-4 rounded-xl">
            <h4 className="font-semibold mb-2 title-font">نصائح المزج:</h4>
            <ul className="space-y-2 text-sm text-gray-600 body-font">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                <span>الأحمر + الأصفر = برتقالي</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                <span>الأزرق + الأصفر = أخضر</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                <span>الأحمر + الأزرق = بنفسجي</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-1.5" />
                <span>جرب مزج الألوان المختلفة لاكتشاف ألوان جديدة!</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ColorMixingGame;