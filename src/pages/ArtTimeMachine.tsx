import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, Palette, Book, Trophy, Users, Image as ImageIcon, History,
  Brush, Star, Award, Medal, Crown, Target, Brain, Heart, Sparkles,
  Lightbulb, Zap, CheckCircle, Music, Volume2, VolumeX
} from 'lucide-react';
import { Player } from '@lottiefiles/react-lottie-player';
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
import GameAudioControls from '../components/GameAudioControls';
import { useGameAudio } from '../hooks/useGameAudio';
import ArtCanvas from '../components/ArtCanvas';
import HeritageQuiz from '../components/HeritageQuiz';
import CalligraphyGame from '../components/CalligraphyGame';
import ColorMixing from '../components/ColorMixingGame';
import PageHero from '../components/PageHero';
import LightMaze from '../components/LightMazeGame';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ArtPeriod {
  id: string;
  name: string;
  year: string;
  description: string;
  techniques: string[];
  image: string;
  learningObjectives: string[];
  artisticSkills: string[];
  culturalContext: string;
}

const artPeriods: ArtPeriod[] = [
  {
    id: 'rock-art',
    name: 'نقوش الجمال',
    year: '6000 ق.م',
    description: 'فن النقش على الصخور في منطقة حائل، يعكس حياة الإنسان القديم وثقافته',
    techniques: ['النقش البارز', 'النقش الغائر', 'التلوين الطبيعي'],
    image: '/assets/landmarks/landmark_hail_1777142870160.png',
    learningObjectives: [
      'فهم تقنيات النقش على الصخور',
      'تحليل الرموز والأشكال القديمة',
      'ربط الفن بالحياة اليومية القديمة'
    ],
    artisticSkills: [
      'تقنيات النقش الأساسية',
      'فهم التكوين الفني',
      'استخدام الأدوات البدائية'
    ],
    culturalContext: 'تعكس نقوش الجمال في حائل حياة الإنسان القديم وعلاقته بالبيئة المحيطة، وتوثق الحياة البرية والاجتماعية'
  },
  {
    id: 'deer-art',
    name: 'نقوش الغزلان',
    year: '5000 ق.م',
    description: 'فن نقش الغزلان في منطقة جبة بحائل، يجسد جمال الحياة البرية القديمة',
    techniques: ['النحت المعماري', 'النقش البارز', 'التظليل الطبيعي'],
    image: '/assets/landmarks/landmark_alula_1777142884592.png',
    learningObjectives: [
      'دراسة أساليب نقش الحيوانات',
      'فهم تقنيات التظليل',
      'تعلم النسب التشريحية'
    ],
    artisticSkills: [
      'تصميم النقوش الحيوانية',
      'تقنيات النقش المتقدمة',
      'دراسة الحركة والتكوين'
    ],
    culturalContext: 'تمثل نقوش الغزلان في جبة شاهداً على تنوع الحياة البرية في المنطقة وأهميتها في حياة الإنسان القديم'
  },
  {
    id: 'madain-saleh',
    name: 'مدائن صالح',
    year: '100 ق.م',
    description: 'النقوش التاريخية في مدائن صالح، تجمع بين الفن والعمارة القديمة',
    techniques: ['النحت الصخري', 'الزخرفة النبطية', 'الكتابات القديمة'],
    image: '/assets/landmarks/landmark_madain_saleh_1777142856006.png',
    learningObjectives: [
      'دراسة العمارة النبطية',
      'فهم الزخارف التاريخية',
      'تحليل النقوش الكتابية'
    ],
    artisticSkills: [
      'تصميم العناصر المعمارية',
      'نحت الزخارف التاريخية',
      'دراسة الخطوط القديمة'
    ],
    culturalContext: 'تعكس نقوش مدائن صالح عظمة الحضارة النبطية وتطورها الفني والمعماري'
  },
  {
    id: 'islamic',
    name: 'الفن الإسلامي',
    year: '700 م',
    description: 'الفن الإسلامي وتأثيره على المنطقة، يتميز بالزخارف الهندسية والخط العربي',
    techniques: ['الزخرفة الهندسية', 'الخط العربي', 'التذهيب'],
    image: '/assets/landmarks/landmark_makkah_1777142912543.png',
    learningObjectives: [
      'إتقان الزخارف الهندسية',
      'تعلم أنماط الخط العربي',
      'فهم فن التذهيب'
    ],
    artisticSkills: [
      'تصميم الأنماط الهندسية',
      'كتابة الخط العربي',
      'تقنيات التذهيب'
    ],
    culturalContext: 'يمثل الفن الإسلامي مزيجاً من الجمال والروحانية، ويعكس القيم الإسلامية في الفن'
  },
];

interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  points: number;
  artPeriod: string;
  skills: string[];
  timeLimit: number;
  requirements: string[];
  type: 'art' | 'quiz' | 'calligraphy' | 'memory';
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  progress: number;
  total: number;
  reward: number;
}

const challenges: Challenge[] = [
  {
    id: 'challenge-1',
    title: 'محاكاة النقوش الصخرية',
    description: 'قم بإعادة تصميم نقش صخري قديم باستخدام الأدوات الرقمية',
    difficulty: 'beginner',
    points: 100,
    artPeriod: 'rock-art',
    skills: ['النقش', 'التصميم', 'المحاكاة'],
    timeLimit: 30,
    requirements: [
      'استخدام الألوان الطبيعية',
      'محاكاة الأسلوب القديم',
      'إضافة تفاصيل واقعية'
    ],
    type: 'art'
  },
  {
    id: 'challenge-2',
    title: 'تصميم واجهة نبطية',
    description: 'صمم واجهة معمارية تجمع بين الطراز النبطي والأسلوب المعاصر',
    difficulty: 'intermediate',
    points: 200,
    artPeriod: 'nabataean',
    skills: ['العمارة', 'التصميم', 'الزخرفة'],
    timeLimit: 45,
    requirements: [
      'دمج العناصر النبطية',
      'إضافة لمسات معاصرة',
      'مراعاة النسب المعمارية'
    ],
    type: 'art'
  },
  {
    id: 'challenge-3',
    title: 'الزخرفة الإسلامية',
    description: 'ابتكر نمطاً زخرفياً يجمع بين الهندسة والنباتات',
    difficulty: 'advanced',
    points: 300,
    artPeriod: 'islamic',
    skills: ['الزخرفة', 'التكرار', 'التناسق'],
    timeLimit: 60,
    requirements: [
      'استخدام الأنماط الهندسية',
      'دمج العناصر النباتية',
      'تحقيق التناظر'
    ],
    type: 'calligraphy'
  },
];

const achievements: Achievement[] = [
  {
    id: 'explorer',
    title: 'مستكشف الفن',
    description: 'أكمل تحديات من كل العصور الفنية',
    icon: <Star className="w-6 h-6 text-yellow-500" />,
    progress: 3,
    total: 12,
    reward: 500
  },
  {
    id: 'master',
    title: 'أستاذ الفنون',
    description: 'أتقن جميع التقنيات الفنية الأساسية',
    icon: <Crown className="w-6 h-6 text-purple-500" />,
    progress: 5,
    total: 10,
    reward: 1000
  },
  {
    id: 'innovator',
    title: 'مبتكر الأساليب',
    description: 'ابتكر أسلوباً فنياً فريداً',
    icon: <Lightbulb className="w-6 h-6 text-blue-500" />,
    progress: 2,
    total: 5,
    reward: 750
  }
];

const ArtTimeMachine = () => {
  const { playSound } = useGameAudio('art');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('rock-art');
  const [userProgress, setUserProgress] = useState({
    points: 850,
    completedChallenges: 5,
    skillLevels: {
      drawing: 65,
      design: 45,
      history: 80,
    },
  });
  const [showTutorial, setShowTutorial] = useState(true);
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#000000');

  const progressData = {
    labels: ['الرسم', 'التصميم', 'المعرفة التاريخية'],
    datasets: [
      {
        label: 'مستوى المهارات',
        data: [
          userProgress.skillLevels.drawing,
          userProgress.skillLevels.design,
          userProgress.skillLevels.history,
        ],
        fill: true,
        backgroundColor: 'rgba(243, 141, 28, 0.2)',
        borderColor: 'rgba(243, 141, 28, 1)',
        tension: 0.4,
      },
    ],
  };

  const currentPeriod = artPeriods.find(period => period.id === selectedPeriod);
  const periodChallenges = challenges.filter(challenge => challenge.artPeriod === selectedPeriod);

  const handleChallengeStart = (challenge: Challenge) => {
    playSound('click');
    setSelectedChallenge(challenge);
  };

  const handleChallengeComplete = (score: number) => {
    if (selectedChallenge) {
      playSound('complete');
      setShowConfetti(true);
      onComplete(score);
      setTimeout(() => {
        setShowConfetti(false);
        setSelectedChallenge(null);
      }, 3000);
    }
  };

  const onComplete = (score: number) => {
    setUserProgress(prev => ({
      ...prev,
      points: prev.points + score,
      completedChallenges: prev.completedChallenges + 1
    }));
  };

  const renderChallenge = () => {
    if (!selectedChallenge) return null;

    switch (selectedChallenge.type) {
      case 'art':
        return (
          <ArtCanvas
            tool="brush"
            color={selectedColor}
            onUpdate={(evaluation) => {
              const totalScore = Object.values(evaluation).reduce((a, b) => a + b, 0) / 4;
              if (totalScore >= 80) {
                handleChallengeComplete(totalScore);
              }
            }}
          />
        );
      case 'quiz':
        return (
          <HeritageQuiz
            locationId="madain-saleh"
            timeLimit={selectedChallenge.timeLimit}
            onComplete={handleChallengeComplete}
            onSkip={() => {
              playSound('click');
              setSelectedChallenge(null);
            }}
          />
        );
      case 'calligraphy':
        return (
          <CalligraphyGame
            word="بسم الله الرحمن الرحيم"
            template="https://example.com/template.png"
            difficulty={selectedChallenge.difficulty}
            onComplete={() => handleChallengeComplete(100)}
          />
        );
      case 'memory':
        return (
          <LightMaze
            onComplete={handleChallengeComplete}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Header */}
      <PageHero 
        title="بنات الوطن الصغيرات" 
        description="آلة الزمن الفنية وتراث الأجداد" 
        imageUrl="/assets/gallery-stories/saudi_girl_book_1777142014628.png" 
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-3 md:p-6"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4 md:mb-8 mobile-page-header">
          <div>
            <h1 className="text-xl md:text-3xl font-bold text-primary-900 title-font">آلة الزمن الفنية</h1>
            <p className="text-sm text-gray-600 mt-1 body-font hidden md:block">رحلة عبر تاريخ الفن في المملكة العربية السعودية</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <GameAudioControls gameType="art" />
            <div className="flex items-center gap-1 bg-primary-50 px-3 py-1.5 rounded-lg text-sm">
              <Trophy className="w-4 h-4 text-primary-500" />
              <span className="font-bold text-primary-900">{userProgress.points}</span>
            </div>
            <div className="flex items-center gap-1 bg-primary-50 px-3 py-1.5 rounded-lg text-sm">
              <Book className="w-4 h-4 text-primary-500" />
              <span className="font-bold text-primary-900">{userProgress.completedChallenges} تحدي</span>
            </div>
          </div>
        </div>

        {showTutorial && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-5 md:p-8 max-w-2xl w-full mobile-modal">
              <h2 className="text-xl md:text-2xl font-bold mb-3 title-font">مرحباً بك في آلة الزمن الفنية!</h2>
              <div className="space-y-3 body-font text-sm md:text-base">
                <p>اكتشف تاريخ الفن السعودي عبر العصور المختلفة:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>استكشف الفترات التاريخية المختلفة</li>
                  <li>تعلم التقنيات الفنية المميزة لكل عصر</li>
                  <li>أكمل التحيات واكسب النقاط</li>
                  <li>طور مهاراتك الفنية واحصل على الإنجازات</li>
                </ul>
                <button 
                  className="btn-primary mt-4 w-full md:w-auto"
                  onClick={() => setShowTutorial(false)}
                >
                  <Zap className="w-5 h-5" />
                  <span>ابدأ الرحلة</span>
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
          <div className="md:col-span-3 bg-gray-50 rounded-lg p-3 md:p-4">
            <h3 className="text-lg font-semibold mb-4 title-font">الخط الزمني</h3>
            <div className="space-y-4">
              {artPeriods.map((period) => (
                <button
                  key={period.id}
                  onClick={() => setSelectedPeriod(period.id)}
                  className={`w-full p-4 rounded-lg transition-colors ${
                    selectedPeriod === period.id
                      ? 'bg-primary-100 text-primary-900'
                      : 'hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <History className="w-5 h-5" />
                    <div className="text-right">
                      <h4 className="font-semibold title-font">{period.name}</h4>
                      <p className="text-sm text-gray-600 body-font">{period.year}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-6">
            {selectedChallenge ? (
              renderChallenge()
            ) : (
              <>
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <div className="aspect-w-16 aspect-h-9 mb-6">
                    <img
                      src={currentPeriod?.image}
                      alt={currentPeriod?.name}
                      className="rounded-lg object-cover w-full h-64"
                    />
                  </div>
                  <h2 className="text-2xl font-bold mb-4 title-font">{currentPeriod?.name}</h2>
                  <p className="text-gray-600 mb-6 body-font">{currentPeriod?.description}</p>
                  
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold mb-3 title-font">الأهداف التعليمية</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {currentPeriod?.learningObjectives.map((objective, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                          <Target className="w-5 h-5 text-primary-500" />
                          <span className="body-font">{objective}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 mb-4 md:mb-6 mobile-technique-cards">
                    {currentPeriod?.techniques.map((technique, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 p-4 rounded-lg text-center"
                      >
                        <Palette className="w-6 h-6 mx-auto mb-2 text-primary-500" />
                        <span className="text-sm body-font">{technique}</span>
                      </div>
                    ))}
                  </div>

                  <div className="bg-primary-50 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold mb-2 title-font">السياق الثقافي</h3>
                    <p className="text-gray-700 body-font">{currentPeriod?.culturalContext}</p>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold mb-6 title-font">التحديات الفنية</h3>
                  <div className="space-y-4">
                    {periodChallenges.map((challenge) => (
                      <div
                        key={challenge.id}
                        className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <h4 className="font-semibold title-font">{challenge.title}</h4>
                          <div className="flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800">
                              {challenge.points} نقطة
                            </span>
                            <span className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800">
                              {challenge.timeLimit} دقيقة
                            </span>
                          </div>
                        </div>
                        <p className="text-gray-600 text-sm mb-4 body-font">{challenge.description}</p>
                        
                        <div className="flex gap-2 mb-4">
                          {challenge.skills.map((skill, index) => (
                            <span 
                              key={index}
                              className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>

                        <div className="mb-4">
                          <h5 className="text-sm font-semibold mb-2 title-font">المتطلبات:</h5>
                          <ul className="space-y-1">
                            {challenge.requirements.map((req, index) => (
                              <li key={index} className="flex items-center gap-2 text-sm text-gray-600 body-font">
                                <CheckCircle className="w-4 h-4 text-primary-500" />
                                {req}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button 
                          className="btn-primary w-full"
                          onClick={() => handleChallengeStart(challenge)}
                        >
                          <ImageIcon className="w-5 h-5" />
                          <span>ابدأ التحدي</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="md:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h3 className="text-lg font-semibold mb-4 title-font">تقدم المهارات</h3>
              <div className="h-64">
                <Line
                  data={progressData}
                  options={{
                    responsive: true,
                    scales: {
                      r: {
                        beginAtZero: true,
                        max: 100,
                      },
                    },
                  }}
                />
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold mb-4 title-font">الإنجازات</h3>
              <div className="space-y-4">
                {achievements.map((achievement) => (
                  <div key={achievement.id} className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3 mb-2">
                      {achievement.icon}
                      <div>
                        <h4 className="font-semibold title-font">{achievement.title}</h4>
                        <p className="text-sm text-gray-600 body-font">{achievement.description}</p>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>{achievement.progress} / {achievement.total}</span>
                        <span>{achievement.reward} نقطة</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-500 h-2 rounded-full"
                          style={{ width: `${(achievement.progress / achievement.total) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ArtTimeMachine;