import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Star, Trophy, Timer, Book, Heart, Target, Award } from 'lucide-react';
import Confetti from 'react-confetti';

interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'drawing' | 'coloring' | 'puzzle' | 'quiz';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  points: number;
  timeLimit: number;
  imageUrl?: string;
  objectives: string[];
  requirements: string[];
  tips: string[];
}

interface GameChallengesProps {
  challenges: Challenge[];
  onChallengeComplete: (challengeId: string, score: number) => void;
}

const GameChallenges: React.FC<GameChallengesProps> = ({
  challenges,
  onChallengeComplete,
}) => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [progress, setProgress] = useState<{ [key: string]: number }>({});

  const handleChallengeStart = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
  };

  const handleChallengeComplete = (score: number) => {
    if (selectedChallenge) {
      setShowConfetti(true);
      onChallengeComplete(selectedChallenge.id, score);
      setTimeout(() => {
        setShowConfetti(false);
        setSelectedChallenge(null);
      }, 3000);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'text-green-500';
      case 'intermediate':
        return 'text-yellow-500';
      case 'advanced':
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  const getChallengeIcon = (type: string) => {
    switch (type) {
      case 'drawing':
        return <Palette className="w-6 h-6" />;
      case 'coloring':
        return <Heart className="w-6 h-6" />;
      case 'puzzle':
        return <Target className="w-6 h-6" />;
      case 'quiz':
        return <Book className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-8">
      {showConfetti && <Confetti />}

      {!selectedChallenge ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {challenges.map((challenge) => (
            <motion.div
              key={challenge.id}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              {challenge.imageUrl && (
                <div className="relative h-48">
                  <img
                    src={challenge.imageUrl}
                    alt={challenge.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4 text-primary-500" />
                      <span className="text-sm font-bold">{challenge.points}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    {getChallengeIcon(challenge.type)}
                    <h3 className="text-lg font-bold title-font">{challenge.title}</h3>
                  </div>
                  <div className="flex items-center gap-1">
                    <Timer className="w-4 h-4" />
                    <span className="text-sm">{Math.floor(challenge.timeLimit / 60)} دقيقة</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 body-font">{challenge.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Star className={`w-4 h-4 ${getDifficultyColor(challenge.difficulty)}`} />
                    <span className="text-sm font-medium body-font">
                      {challenge.difficulty === 'beginner' && 'مبتدئ'}
                      {challenge.difficulty === 'intermediate' && 'متوسط'}
                      {challenge.difficulty === 'advanced' && 'متقدم'}
                    </span>
                  </div>
                  {progress[challenge.id] && (
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-primary-500" />
                      <span className="text-sm">{progress[challenge.id]}%</span>
                    </div>
                  )}
                </div>

                <button
                  className="btn-primary w-full"
                  onClick={() => handleChallengeStart(challenge)}
                >
                  <Target className="w-5 h-5" />
                  <span>ابدأ التحدي</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold title-font">{selectedChallenge.title}</h2>
              <p className="text-gray-600 mt-1 body-font">{selectedChallenge.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
                <Timer className="w-5 h-5 text-primary-500" />
                <span className="font-bold">{Math.floor(selectedChallenge.timeLimit / 60)} دقيقة</span>
              </div>
              <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
                <Trophy className="w-5 h-5 text-primary-500" />
                <span className="font-bold">{selectedChallenge.points} نقطة</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4 title-font">الأهداف</h3>
                <div className="space-y-3">
                  {selectedChallenge.objectives.map((objective, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-white p-3 rounded-lg"
                    >
                      <div className="w-6 h-6 bg-primary-100 text-primary-500 rounded-full flex items-center justify-center">
                        {index + 1}
                      </div>
                      <span className="body-font">{objective}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4 title-font">نصائح مفيدة</h3>
                <div className="space-y-3">
                  {selectedChallenge.tips.map((tip, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Book className="w-5 h-5 text-primary-500" />
                      <span className="text-gray-600 body-font">{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="bg-gray-50 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4 title-font">المتطلبات</h3>
                <div className="space-y-3">
                  {selectedChallenge.requirements.map((req, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-red-500" />
                      <span className="text-gray-600 body-font">{req}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                className="btn-primary w-full"
                onClick={() => handleChallengeComplete(100)}
              >
                <Star className="w-5 h-5" />
                <span>إكمال التحدي</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GameChallenges;