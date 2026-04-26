import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Map, Award, Heart } from 'lucide-react';

interface GameProgressProps {
  level: number;
  totalStars: number;
  completedLocations: number;
  totalLocations: number;
  unlockedCharacters: number;
  totalCharacters: number;
  achievements: {
    id: string;
    name: string;
    description: string;
    progress: number;
    completed: boolean;
  }[];
}

const GameProgress: React.FC<GameProgressProps> = ({
  level,
  totalStars,
  completedLocations,
  totalLocations,
  unlockedCharacters,
  totalCharacters,
  achievements,
}) => {
  const getLevelTitle = (level: number) => {
    switch (level) {
      case 1:
        return 'المستكشف المبتدئ';
      case 2:
        return 'الفنان الواعد';
      case 3:
        return 'حارس التراث';
      case 4:
        return 'أستاذ الفنون';
      case 5:
        return 'سفير التراث';
      default:
        return `المستوى ${level}`;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="bg-primary-50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <Trophy className="w-12 h-12 text-primary-500" />
              <div>
                <h3 className="text-xl font-bold title-font">{getLevelTitle(level)}</h3>
                <p className="text-gray-600 body-font">المستوى {level}</p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>التقدم للمستوى التالي</span>
                  <span>{totalStars % 100}/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${totalStars % 100}%` }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <Star className="w-8 h-8 text-secondary-400 mx-auto mb-2" />
                  <span className="block font-bold">{totalStars}</span>
                  <span className="text-sm text-gray-600">نجمة</span>
                </div>
                <div className="text-center">
                  <Map className="w-8 h-8 text-primary-500 mx-auto mb-2" />
                  <span className="block font-bold">{completedLocations}/{totalLocations}</span>
                  <span className="text-sm text-gray-600">موقع</span>
                </div>
                <div className="text-center">
                  <Heart className="w-8 h-8 text-red-500 mx-auto mb-2" />
                  <span className="block font-bold">{unlockedCharacters}/{totalCharacters}</span>
                  <span className="text-sm text-gray-600">صديق</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4 title-font">المكافآت القادمة</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl">
                <Award className="w-6 h-6 text-primary-500" />
                <div>
                  <h4 className="font-semibold title-font">شخصية جديدة</h4>
                  <p className="text-sm text-gray-600 body-font">اجمع 50 نجمة لفتح شخصية جديدة</p>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white p-3 rounded-xl">
                <Map className="w-6 h-6 text-primary-500" />
                <div>
                  <h4 className="font-semibold title-font">موقع جديد</h4>
                  <p className="text-sm text-gray-600 body-font">أكمل الموقع الحالي بـ 3 نجوم</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 title-font">الإنجازات</h3>
          <div className="space-y-4">
            {achievements.map((achievement) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`bg-white rounded-xl p-4 border-2 ${
                  achievement.completed
                    ? 'border-primary-500'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className={`w-6 h-6 ${
                    achievement.completed
                      ? 'text-primary-500'
                      : 'text-gray-400'
                  }`} />
                  <div>
                    <h4 className="font-semibold title-font">{achievement.name}</h4>
                    <p className="text-sm text-gray-600 body-font">{achievement.description}</p>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{achievement.progress}%</span>
                    {achievement.completed && (
                      <span className="text-primary-500">مكتمل!</span>
                    )}
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${achievement.progress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameProgress;