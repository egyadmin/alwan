import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Star, Award, Book, Heart, Target, Trophy, Clock } from 'lucide-react';
import { Line } from 'react-chartjs-2';
import useSculptureStore from '../store/sculptureStore';

interface LearningObjective {
  id: string;
  title: string;
  description: string;
  progress: number;
  requirements: string[];
  reward: number;
}

const learningObjectives: LearningObjective[] = [
  {
    id: 'basic-sculpting',
    title: 'أساسيات النحت',
    description: 'تعلم التقنيات الأساسية للنحت باستخدام الإزميل',
    progress: 0,
    requirements: [
      'إكمال 3 تحديات أساسية',
      'استخدام الإزميل لمدة 10 دقائق',
      'إنشاء نحت بسيط'
    ],
    reward: 100
  },
  {
    id: 'advanced-techniques',
    title: 'التقنيات المتقدمة',
    description: 'إتقان تقنيات النحت المتقدمة والتفاصيل الدقيقة',
    progress: 0,
    requirements: [
      'إكمال 5 تحديات متقدمة',
      'استخدام جميع الأدوات',
      'إنشاء نحت معقد'
    ],
    reward: 200
  },
  {
    id: 'artistic-mastery',
    title: 'الإتقان الفني',
    description: 'تطوير أسلوب فني فريد وإبداعي',
    progress: 0,
    requirements: [
      'إكمال 10 تحديات',
      'الحصول على تقييم ممتاز',
      'إنشاء معرض شخصي'
    ],
    reward: 300
  }
];

const SculptureLearningSystem = () => {
  const { level, experience, completedChallenges, skills } = useSculptureStore();

  const chartOptions = {
    responsive: true,
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: {
          stepSize: 20
        }
      }
    },
    plugins: {
      legend: {
        display: false
      }
    }
  };

  const skillsData = {
    labels: ['النحت', 'التصميم', 'التفاصيل', 'الإبداع', 'التكوين'],
    datasets: [
      {
        data: [
          skills.sculpting || 0,
          skills.design || 0,
          skills.detail || 0,
          skills.creativity || 0,
          skills.composition || 0
        ],
        backgroundColor: 'rgba(243, 141, 28, 0.2)',
        borderColor: 'rgba(243, 141, 28, 1)',
        borderWidth: 2,
        fill: true
      }
    ]
  };

  const calculateProgress = (objective: LearningObjective) => {
    // حساب التقدم بناءً على المتطلبات المكتملة
    let progress = 0;
    switch (objective.id) {
      case 'basic-sculpting':
        progress = Math.min(100, (completedChallenges.length / 3) * 100);
        break;
      case 'advanced-techniques':
        progress = Math.min(100, (completedChallenges.length / 5) * 100);
        break;
      case 'artistic-mastery':
        progress = Math.min(100, (completedChallenges.length / 10) * 100);
        break;
    }
    return progress;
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
                  <span>{experience} / 1000 XP</span>
                  <span>{Math.round((experience / 1000) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(experience / 1000) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 title-font">الأهداف التعليمية</h3>
            <div className="space-y-4">
              {learningObjectives.map((objective) => {
                const currentProgress = calculateProgress(objective);
                return (
                  <motion.div
                    key={objective.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gray-50 rounded-lg p-4"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <Target className="w-6 h-6 text-primary-500" />
                      <div>
                        <h4 className="font-semibold title-font">{objective.title}</h4>
                        <p className="text-sm text-gray-600 body-font">{objective.description}</p>
                      </div>
                    </div>
                    <div className="space-y-2 mb-3">
                      {objective.requirements.map((req, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full ${
                            currentProgress >= ((index + 1) / objective.requirements.length) * 100
                              ? 'bg-primary-500'
                              : 'bg-gray-300'
                          }`} />
                          <span className="text-gray-600 body-font">{req}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2 text-sm">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span>{objective.reward} XP</span>
                      </div>
                      <span className="text-sm font-medium">{Math.round(currentProgress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${currentProgress}%` }}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        <div>
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-4 title-font">تطور المهارات</h3>
            <div className="h-64">
              <Line
                data={skillsData}
                options={chartOptions}
              />
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold mb-4 title-font">الإنجازات</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-primary-500" />
                  <span className="font-semibold title-font">وقت النحت</span>
                </div>
                <p className="text-2xl font-bold">{Math.floor(experience / 100)} دقيقة</p>
              </div>
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-5 h-5 text-primary-500" />
                  <span className="font-semibold title-font">التحديات المكتملة</span>
                </div>
                <p className="text-2xl font-bold">{completedChallenges.length}</p>
              </div>
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Brain className="w-5 h-5 text-primary-500" />
                  <span className="font-semibold title-font">المهارات المكتسبة</span>
                </div>
                <p className="text-2xl font-bold">{Object.keys(skills).length}</p>
              </div>
              <div className="bg-primary-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-primary-500" />
                  <span className="font-semibold title-font">مستوى الإتقان</span>
                </div>
                <p className="text-2xl font-bold">{level}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SculptureLearningSystem;