import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Target, Award, Medal, Crown } from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  type: 'bronze' | 'silver' | 'gold' | 'platinum';
  completed: boolean;
  icon: 'trophy' | 'star' | 'target' | 'award' | 'medal' | 'crown';
}

interface GameAchievementsProps {
  achievements: Achievement[];
}

const GameAchievements: React.FC<GameAchievementsProps> = ({ achievements }) => {
  const getAchievementIcon = (icon: string) => {
    switch (icon) {
      case 'trophy':
        return <Trophy className="w-6 h-6" />;
      case 'star':
        return <Star className="w-6 h-6" />;
      case 'target':
        return <Target className="w-6 h-6" />;
      case 'award':
        return <Award className="w-6 h-6" />;
      case 'medal':
        return <Medal className="w-6 h-6" />;
      case 'crown':
        return <Crown className="w-6 h-6" />;
      default:
        return <Trophy className="w-6 h-6" />;
    }
  };

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'platinum':
        return {
          bg: 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500',
          text: 'text-white',
          icon: 'text-white',
        };
      case 'gold':
        return {
          bg: 'bg-gradient-to-r from-secondary-400 to-secondary-600',
          text: 'text-white',
          icon: 'text-white',
        };
      case 'silver':
        return {
          bg: 'bg-gradient-to-r from-gray-300 to-gray-500',
          text: 'text-white',
          icon: 'text-white',
        };
      default:
        return {
          bg: 'bg-gradient-to-r from-earth-400 to-earth-600',
          text: 'text-white',
          icon: 'text-white',
        };
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 title-font">الإنجازات</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {achievements.map((achievement) => {
          const styles = getTypeStyles(achievement.type);
          
          return (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`rounded-xl overflow-hidden shadow-md ${
                achievement.completed ? styles.bg : 'bg-gray-100'
              }`}
            >
              <div className="p-4">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-full ${
                    achievement.completed ? styles.bg : 'bg-gray-200'
                  }`}>
                    {getAchievementIcon(achievement.icon)}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-bold text-lg mb-1 title-font ${
                      achievement.completed ? styles.text : 'text-gray-800'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-sm mb-3 body-font ${
                      achievement.completed ? 'text-gray-100' : 'text-gray-600'
                    }`}>
                      {achievement.description}
                    </p>
                    <div className="flex justify-between items-center text-sm mb-2">
                      <span className={achievement.completed ? styles.text : 'text-gray-600'}>
                        {achievement.progress} / {achievement.total}
                      </span>
                      <span className={achievement.completed ? styles.text : 'text-gray-600'}>
                        {Math.round((achievement.progress / achievement.total) * 100)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full transition-all duration-500 ${
                          achievement.completed
                            ? 'bg-white'
                            : 'bg-primary-500'
                        }`}
                        style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default GameAchievements;