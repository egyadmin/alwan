import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Star, Award, Book, Palette, Brush, Heart } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface Skill {
  name: string;
  level: number;
  progress: number[];
  description: string;
  icon: React.ReactNode;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  icon: React.ReactNode;
}

interface ArtLearningSystemProps {
  skills: Skill[];
  achievements: Achievement[];
  currentLevel: number;
  totalLevels: number;
  onSkillClick: (skillName: string) => void;
}

const ArtLearningSystem: React.FC<ArtLearningSystemProps> = ({
  skills,
  achievements,
  currentLevel,
  totalLevels,
  onSkillClick,
}) => {
  const chartOptions = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="space-y-8">
      {/* المستوى الحالي */}
      <div className="bg-primary-50 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold title-font">مستوى التقدم</h3>
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-semibold">المستوى {currentLevel} من {totalLevels}</span>
          </div>
        </div>
        <div className="w-full bg-white rounded-full h-4 shadow-inner">
          <div
            className="bg-primary-500 h-4 rounded-full transition-all duration-500"
            style={{ width: `${(currentLevel / totalLevels) * 100}%` }}
          />
        </div>
      </div>

      {/* المهارات */}
      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 title-font">المهارات الفنية</h3>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="cursor-pointer"
                onClick={() => onSkillClick(skill.name)}
              >
                <div className="flex items-center gap-3 mb-2">
                  {skill.icon}
                  <div>
                    <h4 className="font-semibold title-font">{skill.name}</h4>
                    <p className="text-sm text-gray-600 body-font">{skill.description}</p>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                  <div className="absolute -top-6 right-0">
                    <span className="text-sm font-semibold">{skill.level}%</span>
                  </div>
                </div>
                <div className="mt-4 h-32">
                  <Line
                    data={{
                      labels: Array.from({ length: skill.progress.length }, (_, i) => `أسبوع ${i + 1}`),
                      datasets: [
                        {
                          data: skill.progress,
                          borderColor: '#f38d1c',
                          backgroundColor: 'rgba(243, 141, 28, 0.1)',
                          fill: true,
                          tension: 0.4,
                        },
                      ],
                    }}
                    options={chartOptions}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 title-font">الإنجازات</h3>
          <div className="space-y-4">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gray-50 rounded-lg p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  {achievement.icon}
                  <div>
                    <h4 className="font-semibold title-font">{achievement.title}</h4>
                    <p className="text-sm text-gray-600 body-font">{achievement.description}</p>
                  </div>
                </div>
                <div className="mt-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>{achievement.progress} / {achievement.total}</span>
                    <span>{Math.round((achievement.progress / achievement.total) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* نصائح تعليمية */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 title-font">نصائح تعليمية</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-primary-50 rounded-lg p-4">
            <Brush className="w-8 h-8 text-primary-500 mb-2" />
            <h4 className="font-semibold mb-2 title-font">تقنيات الرسم</h4>
            <p className="text-sm text-gray-600 body-font">
              تعلم كيفية استخدام الفرشاة بشكل صحيح وتطبيق الضغط المناسب
            </p>
          </div>
          <div className="bg-primary-50 rounded-lg p-4">
            <Palette className="w-8 h-8 text-primary-500 mb-2" />
            <h4 className="font-semibold mb-2 title-font">نظرية الألوان</h4>
            <p className="text-sm text-gray-600 body-font">
              اكتشف كيفية مزج الألوان وإنشاء تناسقات جميلة
            </p>
          </div>
          <div className="bg-primary-50 rounded-lg p-4">
            <Heart className="w-8 h-8 text-primary-500 mb-2" />
            <h4 className="font-semibold mb-2 title-font">التعبير الفني</h4>
            <p className="text-sm text-gray-600 body-font">
              عبر عن مشاعرك وأفكارك من خلال الفن
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArtLearningSystem;