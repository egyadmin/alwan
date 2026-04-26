import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer, Star, Award, Book, Palette, Target, Trophy, Flag } from 'lucide-react';
import { Player } from '@lottiefiles/react-lottie-player';
import Confetti from 'react-confetti';
import { Challenge } from '../types/game';
import PuzzleGame from './PuzzleGame';
import HeritageQuiz from './HeritageQuiz';
import CalligraphyGame from './CalligraphyGame';
import ArtCanvas from './ArtCanvas';

interface GameChallengeProps {
  challenge: Challenge;
  onComplete: (score: number) => void;
  onSkip: () => void;
}

const GameChallenge: React.FC<GameChallengeProps> = ({
  challenge,
  onComplete,
  onSkip,
}) => {
  const [timeLeft, setTimeLeft] = useState(challenge.timeLimit);
  const [isActive, setIsActive] = useState(false);
  const [currentObjective, setCurrentObjective] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    }

    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
  };

  const handleComplete = () => {
    setIsActive(false);
    setShowConfetti(true);
    const score = calculateScore();
    onComplete(score);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const calculateScore = () => {
    const timeBonus = Math.floor((timeLeft / challenge.timeLimit) * 50);
    const progressBonus = Math.floor((progress / 100) * 50);
    return Math.min(challenge.points, timeBonus + progressBonus);
  };

  const handleObjectiveComplete = () => {
    const newProgress = ((currentObjective + 1) / challenge.objectives.length) * 100;
    setProgress(newProgress);
    setCurrentObjective(currentObjective + 1);

    if (currentObjective + 1 === challenge.objectives.length) {
      handleComplete();
    }
  };

  const renderChallenge = () => {
    switch (challenge.type) {
      case 'art':
        return (
          <ArtCanvas
            tool="brush"
            color="#000000"
            onUpdate={(evaluation) => {
              const totalScore = Object.values(evaluation).reduce((a, b) => a + b, 0) / 4;
              setProgress(totalScore);
              if (totalScore >= 80) {
                handleComplete();
              }
            }}
          />
        );
      case 'quiz':
        return (
          <HeritageQuiz
            questions={[]}
            timeLimit={challenge.timeLimit}
            onComplete={handleComplete}
            onSkip={onSkip}
          />
        );
      case 'memory':
        return (
          <PuzzleGame
            imageUrl="/assets/game-levels/level_riyadh_gallery_1777143547764.png"
            difficulty={challenge.difficulty}
            onComplete={handleComplete}
          />
        );
      case 'calligraphy':
        return (
          <CalligraphyGame
            word="بسم الله"
            template="https://example.com/template.png"
            difficulty={challenge.difficulty}
            onComplete={handleComplete}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold title-font">{challenge.title}</h2>
          <p className="text-gray-600 mt-1 body-font">{challenge.description}</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Timer className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{formatTime(timeLeft)}</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Trophy className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{challenge.points} نقطة</span>
          </div>
        </div>
      </div>

      {!isActive ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-bold mb-4 title-font">هل أنت مستعد للتحدي؟</h3>
          <button className="btn-primary" onClick={handleStart}>
            <Flag className="w-5 h-5" />
            <span>ابدأ التحدي</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            {renderChallenge()}
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 title-font">الأهداف</h3>
              <div className="space-y-3">
                {challenge.objectives.map((objective, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      index === currentObjective
                        ? 'bg-primary-100'
                        : index < currentObjective
                        ? 'bg-green-100'
                        : 'bg-white'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        index < currentObjective
                          ? 'bg-green-500 text-white'
                          : 'bg-gray-200'
                      }`}
                    >
                      {index < currentObjective ? '✓' : index + 1}
                    </div>
                    <span className="body-font">{objective}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 title-font">نصائح مفيدة</h3>
              <div className="space-y-3">
                {challenge.tips.map((tip, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Book className="w-5 h-5 text-primary-500" />
                    <span className="text-gray-600 body-font">{tip}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold mb-4 title-font">التقدم</h3>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>اكتمال التحدي</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  className="btn-primary flex-1"
                  onClick={handleObjectiveComplete}
                  disabled={currentObjective >= challenge.objectives.length}
                >
                  <Award className="w-5 h-5" />
                  <span>إكمال الهدف</span>
                </button>
                <button
                  className="btn-secondary flex-1"
                  onClick={onSkip}
                >
                  <Timer className="w-5 h-5" />
                  <span>تخطي</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameChallenge;