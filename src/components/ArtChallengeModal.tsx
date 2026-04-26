import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Timer, Award, X } from 'lucide-react';
import ArtChallengeCanvas from './ArtChallengeCanvas';

interface ArtChallengeModalProps {
  challenge: {
    id: string;
    title: string;
    description: string;
    timeLimit: number;
    points: number;
    requirements: string[];
  };
  onClose: () => void;
  onComplete: (score: number) => void;
}

const ArtChallengeModal: React.FC<ArtChallengeModalProps> = ({
  challenge,
  onClose,
  onComplete,
}) => {
  const [timeLeft, setTimeLeft] = useState(challenge.timeLimit * 60);
  const [isActive, setIsActive] = useState(false);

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

  const startChallenge = () => {
    setIsActive(true);
  };

  const handleComplete = () => {
    const score = Math.floor((timeLeft / (challenge.timeLimit * 60)) * challenge.points);
    onComplete(score);
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold title-font">{challenge.title}</h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-6">
            <p className="text-gray-600 mb-4 body-font">{challenge.description}</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
                <Timer className="w-5 h-5 text-primary-500" />
                <span className="font-bold">{formatTime(timeLeft)}</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
                <Award className="w-5 h-5 text-primary-500" />
                <span className="font-bold">{challenge.points} نقطة</span>
              </div>
            </div>
          </div>

          {!isActive ? (
            <div className="text-center mb-6">
              <button className="btn-primary" onClick={startChallenge}>
                ابدأ التحدي
              </button>
            </div>
          ) : (
            <ArtChallengeCanvas
              challengeId={challenge.id}
              onComplete={handleComplete}
            />
          )}

          <div className="mt-6">
            <h3 className="font-semibold mb-2 title-font">المتطلبات:</h3>
            <ul className="space-y-2">
              {challenge.requirements.map((req, index) => (
                <li key={index} className="flex items-center gap-2 text-gray-600 body-font">
                  <span className="w-2 h-2 bg-primary-500 rounded-full" />
                  {req}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ArtChallengeModal;