import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Star, Award, Book, Heart, Target } from 'lucide-react';
import { Line } from 'react-chartjs-2';

interface Skill {
  name: string;
  level: number;
  progress: number[];
  description: string;
}

interface LearningProgressProps {
  skills: Skill[];
  completedChallenges: number;
  totalChallenges: number;
  level: number;
  experience: number;
  nextLevelExperience: number;
}

const ArtLearningProgress: React.FC<LearningProgressProps> = ({
  skills,
  completedChallenges,
  totalChallenges,
  level,
  experience,
  nextLevelExperience,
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
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="grid grid-cols-2 gap-8">
        <div>
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 title-font">مستوى التقدم</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-500" />
                <span className="text-2xl font-bold">{level}</span>
              </div>
              <div className="flex-1">
                <div className="flex justify-between text-sm mb-1">
                  <span>{experience} / {nextLevelExperience} XP</span>
                  <span>{Math.round((experience / nextLevelExperience) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(experience / nextLevelExperience) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 title-font">التحديات المكتملة</h3>
            <div className="bg-primary-50 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Award className="w-6 h-6 text-primary-500" />
                  <span className="text-lg font-semibold">{completedChallenges} / {totalChallenges}</span>
                </div>
                <span className="text-primary-600">
                  {Math.round((completedChallenges / totalChallenges) * 100)}% مكتمل
                </span>
              </div>
              <div className="w-full bg-white rounded-full h-2 mt-2">
                <div
                  className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(completedChallenges / totalChallenges) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 title-font">تطور المهارات</h3>
          <div className="space-y-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <Brain className="w-5 h-5 text-primary-500" />
                    <span className="font-medium title-font">{skill.name}</span>
                  </div>
                  <span className="text-sm font-semibold">{skill.level}%</span>
                </div>
                <div className="h-32">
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
      </div>
    </div>
  );
};

export default ArtLearningProgress;