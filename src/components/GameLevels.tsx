import React from 'react';
import { motion } from 'framer-motion';
import { Flag, Star, Lock, Map, Award, Heart, Book, Trophy, Clock, Target } from 'lucide-react';
import { Level } from '../types/game';

interface GameLevelsProps {
  levels: Level[];
  onLevelSelect: (levelId: string) => void;
}

const GameLevels: React.FC<GameLevelsProps> = ({ levels, onLevelSelect }) => {
  const getIconForReward = (type: string) => {
    switch (type) {
      case 'character':
        return <Heart className="w-4 h-4 text-red-500" />;
      case 'item':
        return <Book className="w-4 h-4 text-primary-500" />;
      case 'achievement':
        return <Award className="w-4 h-4 text-secondary-400" />;
      default:
        return <Star className="w-4 h-4 text-primary-500" />;
    }
  };

  const getChallengeIcon = (type: string) => {
    switch (type) {
      case 'art':
        return <Target className="w-4 h-4" />;
      case 'quiz':
        return <Book className="w-4 h-4" />;
      case 'memory':
        return <Clock className="w-4 h-4" />;
      default:
        return <Flag className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {levels.map((level, index) => (
        <motion.div
          key={level.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl ${
            !level.unlocked ? 'opacity-50 grayscale' : 'hover:-translate-y-1'
          }`}
        >
          <div className="flex flex-col md:grid md:grid-cols-3 md:gap-6">
            <div className="relative h-48 md:h-auto">
              <img
                src={level.image}
                alt={level.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              {level.completed ? (
                <div className="absolute top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-lg">
                  <Trophy className="w-4 h-4" />
                  <span>مكتمل</span>
                </div>
              ) : level.unlocked && (
                <div className="absolute top-4 right-4 bg-primary-500 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 shadow-lg">
                  <Flag className="w-4 h-4" />
                  <span>متاح</span>
                </div>
              )}
              <div className="absolute bottom-4 right-4 flex">
                {Array.from({ length: 3 }).map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                  >
                    <Star
                      className={`w-6 h-6 ${
                        i < level.stars ? 'text-secondary-400 drop-shadow-lg star-filled' : 'text-gray-400 star-empty'
                      }`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>

            <div className="col-span-2 p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2 title-font">{level.name}</h3>
                  <p className="text-gray-600 body-font">{level.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {level.challenges.map((challenge) => (
                  <motion.div
                    key={challenge.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-xl transition-all duration-300 ${
                      challenge.completed
                        ? 'bg-green-50 border-2 border-green-200'
                        : 'bg-gray-50 border-2 border-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getChallengeIcon(challenge.type)}
                        <span className="font-medium title-font">{challenge.name}</span>
                      </div>
                      <div className="flex items-center gap-1 bg-white px-2 py-1 rounded-full shadow-sm">
                        <Trophy className="w-4 h-4 text-primary-500" />
                        <span className="text-sm font-semibold">{challenge.points}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      {challenge.completed ? (
                        <div className="flex items-center gap-1 text-green-600">
                          <Award className="w-4 h-4" />
                          <span className="body-font">تم الإكمال</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-gray-500">
                          <Target className="w-4 h-4" />
                          <span className="body-font">غير مكتمل</span>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mb-6">
                <h4 className="font-semibold mb-3 flex items-center gap-2 title-font">
                  <Trophy className="w-5 h-5 text-primary-500" />
                  <span>المكافآت</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {level.rewards.map((reward) => (
                    <motion.div
                      key={reward.id}
                      whileHover={{ scale: 1.05 }}
                      className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-full shadow-sm"
                    >
                      {getIconForReward(reward.type)}
                      <span className="text-sm body-font">{reward.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`game-btn w-full py-3 px-6 rounded-full shadow-lg flex items-center justify-center gap-3 text-lg font-semibold transition-all duration-300 ${
                  level.unlocked
                    ? 'game-btn-primary'
                    : 'game-btn-disabled'
                }`}
                onClick={() => level.unlocked && onLevelSelect(level.id)}
                disabled={!level.unlocked}
              >
                {level.unlocked ? (
                  <>
                    <Map className="w-6 h-6" />
                    <span>ابدأ المغامرة</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-6 h-6" />
                    <span>أكمل المستوى السابق للفتح</span>
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default GameLevels;