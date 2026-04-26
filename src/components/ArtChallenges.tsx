import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Star, Trophy, Timer, Book, Heart, Target, Award, Flag, Play, Forward } from 'lucide-react';
import Confetti from 'react-confetti';

interface Challenge {
  id: string;
  title: string;
  description: string;
  artType: 'calligraphy' | 'geometric' | 'floral' | 'traditional';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  points: number;
  timeLimit: number;
  imageUrl: string;
  objectives: string[];
  requirements: string[];
  tips: string[];
}

const challenges: Challenge[] = [
  {
    id: 'nabataean-art',
    title: 'الفن النبطي',
    description: 'تعلم أساسيات الفن النبطي وتقنياته المميزة',
    artType: 'traditional',
    difficulty: 'beginner',
    points: 100,
    timeLimit: 600,
    imageUrl: '/assets/game-levels/level_pattern_world_1777143477027.png',
    objectives: [
      'رسم الأشكال الهندسية الأساسية',
      'تطبيق التقنيات النبطية التقليدية',
      'إضافة التفاصيل والزخارف'
    ],
    requirements: [
      'استخدام الألوان التقليدية',
      'الالتزام بالنمط النبطي',
      'إكمال جميع العناصر المطلوبة'
    ],
    tips: [
      'ابدأ بالأشكال الأساسية',
      'استخدم الخطوط المستقيمة والمنحنيات',
      'ركز على التناسق والتوازن'
    ]
  },
  {
    id: 'islamic-geometry',
    title: 'الزخارف الهندسية',
    description: 'تصميم زخارف هندسية إسلامية متقنة',
    artType: 'geometric',
    difficulty: 'intermediate',
    points: 150,
    timeLimit: 900,
    imageUrl: '/assets/game-levels/level_diriyah_secrets_1777143491149.png',
    objectives: [
      'إنشاء النمط الهندسي الأساسي',
      'تكرار النمط بشكل متناسق',
      'إضافة التفاصيل والألوان'
    ],
    requirements: [
      'استخدام الأدوات الهندسية',
      'تحقيق التناظر الكامل',
      'تطبيق نظام الألوان التقليدي'
    ],
    tips: [
      'استخدم المسطرة والفرجار',
      'ابدأ من المركز وتوسع للخارج',
      'حافظ على دقة الزوايا'
    ]
  },
  {
    id: 'arabic-calligraphy',
    title: 'الخط العربي',
    description: 'تعلم أساسيات الخط العربي وأنماطه المختلفة',
    artType: 'calligraphy',
    difficulty: 'advanced',
    points: 200,
    timeLimit: 1200,
    imageUrl: '/assets/game-levels/level_okaz_market_1777143532598.png',
    objectives: [
      'كتابة الحروف الأساسية',
      'تشكيل الكلمات بتناسق',
      'إضافة الزخارف والتشكيل'
    ],
    requirements: [
      'استخدام القلم المناسب',
      'الالتزام بقواعد الخط',
      'تحقيق التوازن في التكوين'
    ],
    tips: [
      'تدرب على الحروف المفردة أولاً',
      'اضبط زاوية القلم',
      'اهتم بنسب الحروف'
    ]
  }
];

interface ArtChallengesProps {
  onComplete: (score: number) => void;
}

const ArtChallenges: React.FC<ArtChallengesProps> = ({ onComplete }) => {
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isActive, setIsActive] = useState(false);
  const [currentObjective, setCurrentObjective] = useState(0);
  const [progress, setProgress] = useState(0);

  const handleChallengeStart = (challenge: Challenge) => {
    setSelectedChallenge(challenge);
    setTimeLeft(challenge.timeLimit);
    setIsActive(true);
  };

  const handleChallengeComplete = () => {
    if (selectedChallenge) {
      const score = calculateScore(timeLeft, selectedChallenge.timeLimit);
      setShowConfetti(true);
      onComplete(score);
      setTimeout(() => {
        setShowConfetti(false);
        setSelectedChallenge(null);
        setIsActive(false);
      }, 3000);
    }
  };

  const calculateScore = (remainingTime: number, totalTime: number) => {
    const timeBonus = Math.floor((remainingTime / totalTime) * 50);
    const progressBonus = Math.floor((progress / 100) * 50);
    return Math.min(100, 50 + timeBonus + progressBonus);
  };

  const handleObjectiveComplete = () => {
    const newProgress = ((currentObjective + 1) / (selectedChallenge?.objectives.length || 1)) * 100;
    setProgress(newProgress);
    setCurrentObjective(currentObjective + 1);

    if (selectedChallenge && currentObjective + 1 === selectedChallenge.objectives.length) {
      handleChallengeComplete();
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
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <img
                src={challenge.imageUrl}
                alt={challenge.title}
                className="w-full h-48 object-cover"
              />
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold title-font">{challenge.title}</h3>
                  <div className="flex items-center gap-1 bg-primary-50 px-2 py-1 rounded-full">
                    <Trophy className="w-4 h-4 text-primary-500" />
                    <span className="text-sm">{challenge.points} نقطة</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 body-font">{challenge.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4 text-gray-500" />
                    <span className="text-sm">{Math.floor(challenge.timeLimit / 60)} دقيقة</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-secondary-400" />
                    <span className="text-sm">{
                      challenge.difficulty === 'beginner' ? 'مبتدئ' :
                      challenge.difficulty === 'intermediate' ? 'متوسط' :
                      'متقدم'
                    }</span>
                  </div>
                </div>

                <button
                  className="game-btn game-btn-primary w-full"
                  onClick={() => handleChallengeStart(challenge)}
                >
                  <Palette className="w-5 h-5" />
                  <span>ابدأ التحدي</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold title-font">{selectedChallenge.title}</h2>
              <p className="text-gray-600 mt-1 body-font">{selectedChallenge.description}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl">
                <Timer className="w-5 h-5 text-primary-500" />
                <span className="font-bold">
                  {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </span>
              </div>
              <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-xl">
                <Trophy className="w-5 h-5 text-primary-500" />
                <span className="font-bold">{selectedChallenge.points} نقطة</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
                <h3 className="text-lg font-semibold mb-4 title-font">الأهداف</h3>
                <div className="space-y-3">
                  {selectedChallenge.objectives.map((objective, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl transition-colors"
                      style={{
                        backgroundColor: index === currentObjective
                          ? 'rgba(22, 163, 74, 0.1)'
                          : index < currentObjective
                          ? 'rgba(22, 163, 74, 0.2)'
                          : 'white'
                      }}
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

              <div className="bg-gray-50 rounded-xl p-6">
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
              <div className="bg-gray-50 rounded-xl p-6 mb-6">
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

              <div className="bg-gray-50 rounded-xl p-6">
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

                {!isActive ? (
                  <button
                    className="game-btn game-btn-primary w-full"
                    onClick={() => setIsActive(true)}
                  >
                    <Play className="w-5 h-5" />
                    <span>ابدأ التحدي</span>
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      className="game-btn game-btn-primary flex-1"
                      onClick={handleObjectiveComplete}
                      disabled={currentObjective >= selectedChallenge.objectives.length}
                    >
                      <Award className="w-5 h-5" />
                      <span>إكمال الهدف</span>
                    </button>
                    <button
                      className="game-btn game-btn-secondary flex-1"
                      onClick={() => {
                        setSelectedChallenge(null);
                        setIsActive(false);
                      }}
                    >
                      <Forward className="w-5 h-5" />
                      <span>تخطي</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtChallenges;