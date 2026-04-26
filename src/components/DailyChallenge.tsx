import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Star, Trophy, Timer, Award, Flame } from 'lucide-react';
import useGameStore from '../store/gameStore';

const DailyChallenge = () => {
  const { dailyChallenge, completeDailyChallenge } = useGameStore();

  const dailyChallenges = [
    {
      id: 'daily-1',
      title: 'رسم الطبيعة',
      description: 'ارسم منظراً طبيعياً باستخدام الألوان المائية',
      type: 'art',
      points: 50,
      timeLimit: 600,
    },
    {
      id: 'daily-2',
      title: 'تحدي الخط',
      description: 'اكتب آية قرآنية بالخط النسخ',
      type: 'calligraphy',
      points: 75,
      timeLimit: 900,
    },
    {
      id: 'daily-3',
      title: 'الزخارف الهندسية',
      description: 'صمم نمطاً هندسياً متكرراً',
      type: 'art',
      points: 60,
      timeLimit: 720,
    },
  ];

  const currentChallenge = dailyChallenges[0]; // In production, this would rotate daily

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-primary-500" />
          <h2 className="text-xl font-bold title-font">تحدي اليوم</h2>
        </div>
        <div className="flex items-center gap-2 bg-orange-100 text-orange-600 px-3 py-1 rounded-full">
          <Flame className="w-4 h-4" />
          <span className="font-bold">{dailyChallenge.streak} أيام متتالية</span>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-primary-50 rounded-lg p-6 mb-6"
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-bold mb-2 title-font">{currentChallenge.title}</h3>
            <p className="text-gray-600 body-font">{currentChallenge.description}</p>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-sm">
            <Trophy className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{currentChallenge.points} نقطة</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Timer className="w-5 h-5 text-gray-500" />
            <span>{Math.floor(currentChallenge.timeLimit / 60)} دقيقة</span>
          </div>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span>مكافأة إضافية: {Math.floor(currentChallenge.points * 0.5)} نقطة</span>
          </div>
        </div>

        {!dailyChallenge.completed ? (
          <button 
            className="btn-primary w-full"
            onClick={() => completeDailyChallenge()}
          >
            <Award className="w-5 h-5" />
            <span>ابدأ التحدي</span>
          </button>
        ) : (
          <div className="bg-green-100 text-green-700 p-4 rounded-lg text-center">
            <Trophy className="w-8 h-8 mx-auto mb-2" />
            <p className="font-bold">أحسنت! لقد أكملت تحدي اليوم</p>
            <p className="text-sm mt-1">عد غداً لتحدٍ جديد</p>
          </div>
        )}
      </motion.div>

      <div>
        <h3 className="text-lg font-bold mb-4 title-font">سجل التحديات</h3>
        <div className="space-y-3">
          {[...Array(7)].map((_, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
            >
              <div className={`w-3 h-3 rounded-full ${index < dailyChallenge.streak ? 'bg-green-500' : 'bg-gray-300'}`} />
              <span className="text-sm body-font">
                {index === 0 ? 'اليوم' : `قبل ${index} أيام`}
              </span>
              {index < dailyChallenge.streak && (
                <Star className="w-4 h-4 text-yellow-500 ml-auto" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DailyChallenge;