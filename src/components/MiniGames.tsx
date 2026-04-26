import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Palette, Star, Trophy, Timer, Gift, Flag, Music, Book, Mountain, Building } from 'lucide-react';
import Confetti from 'react-confetti';
import PatternMatching from './PatternMatchingGame';
import LightMaze from './LightMazeGame';
import DancingLetters from './DancingLettersGame';
import HeritageQuiz from './HeritageQuiz';
import GameAudioControls from './GameAudioControls';
import { useGameAudio } from '../hooks/useGameAudio';

interface MiniGamesProps {
  locationId: string;
  onGameComplete: (gameId: string, score: number) => void;
  onClose?: () => void;
}

const MiniGames: React.FC<MiniGamesProps> = ({
  locationId,
  onGameComplete,
  onClose,
}) => {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [showGameModal, setShowGameModal] = useState(false);
  const { playSound } = useGameAudio('memory');

  const games = {
    'madain-saleh': [
      {
        id: 'pattern-matching',
        title: 'نقوش مدائن صالح',
        description: 'اكتشف النقوش النبطية في مدائن صالح وتعرف على أسرارها',
        type: 'memory',
        difficulty: 'medium',
        imageUrl: '/assets/game-levels/level_pattern_world_1777143477027.png',
        points: 100,
        timeLimit: 120,
        unlocked: true,
      },
      {
        id: 'light-maze',
        title: 'متاهة المقابر النبطية',
        description: 'استكشف المقابر النبطية وحل لغز الضوء والظل',
        type: 'memory',
        difficulty: 'hard',
        imageUrl: '/assets/game-levels/level_mishkat_light_1777143518997.png',
        points: 250,
        timeLimit: 300,
        unlocked: true,
      },
      {
        id: 'heritage-quiz',
        title: 'اختبار مدائن صالح',
        description: 'اختبر معرفتك بتاريخ وحضارة مدائن صالح',
        type: 'quiz',
        difficulty: 'medium',
        imageUrl: '/assets/game-levels/level_rijal_almaa_1777143502709.png',
        points: 150,
        timeLimit: 600,
        unlocked: true,
      }
    ],
    'historic-jeddah': [
      {
        id: 'pattern-matching',
        title: 'زخارف البيت الحجازي',
        description: 'تعرف على الزخارف التقليدية في بيوت جدة القديمة',
        type: 'memory',
        difficulty: 'medium',
        imageUrl: '/assets/game-levels/level_diriyah_secrets_1777143491149.png',
        points: 100,
        timeLimit: 120,
        unlocked: true,
      },
      {
        id: 'dancing-letters',
        title: 'خط الرقعة الحجازي',
        description: 'تعلم الخط الحجازي التقليدي المستخدم في جدة القديمة',
        type: 'art',
        difficulty: 'medium',
        imageUrl: '/assets/game-levels/level_okaz_market_1777143532598.png',
        points: 200,
        timeLimit: 300,
        unlocked: true,
      },
      {
        id: 'heritage-quiz',
        title: 'اختبار جدة التاريخية',
        description: 'اختبر معرفتك بتاريخ جدة وتراثها العمراني',
        type: 'quiz',
        difficulty: 'medium',
        imageUrl: '/assets/landmarks/landmark_madain_saleh_1777142856006.png',
        points: 150,
        timeLimit: 600,
        unlocked: true,
      }
    ],
    'hail-rock-art': [
      {
        id: 'pattern-matching',
        title: 'نقوش جبل أم سنمان',
        description: 'اكتشف النقوش الصخرية في جبل أم سنمان',
        type: 'memory',
        difficulty: 'medium',
        imageUrl: '/assets/landmarks/landmark_alula_1777142884592.png',
        points: 100,
        timeLimit: 120,
        unlocked: true,
      },
      {
        id: 'light-maze',
        title: 'متاهة النقوش الصخرية',
        description: 'استكشف النقوش الصخرية في منطقة جبة',
        type: 'memory',
        difficulty: 'hard',
        imageUrl: '/assets/game-levels/level_riyadh_gallery_1777143547764.png',
        points: 250,
        timeLimit: 300,
        unlocked: true,
      },
      {
        id: 'heritage-quiz',
        title: 'اختبار تاريخ الفن',
        description: 'اختبر معرفتك بتاريخ الفن في منطقة حائل',
        type: 'quiz',
        difficulty: 'medium',
        imageUrl: '/assets/landmarks/landmark_hail_1777142870160.png',
        points: 150,
        timeLimit: 600,
        unlocked: true,
      }
    ]
  };

  const currentGames = games[locationId as keyof typeof games] || games['madain-saleh'];

  const handleGameStart = (game: any) => {
    if (!game.unlocked) return;
    setSelectedGame(game.id);
    setShowGameModal(true);
    playSound('click');
  };

  const handleGameComplete = (score: number) => {
    playSound('complete');
    onGameComplete(selectedGame!, score);
    setShowGameModal(false);
    setSelectedGame(null);
  };

  const getLocationIcon = (locationId: string) => {
    switch (locationId) {
      case 'madain-saleh':
        return <Building className="w-6 h-6 text-primary-500" />;
      case 'historic-jeddah':
        return <Building className="w-6 h-6 text-primary-500" />;
      case 'hail-rock-art':
        return <Mountain className="w-6 h-6 text-primary-500" />;
      default:
        return <Palette className="w-6 h-6 text-primary-500" />;
    }
  };

  const getLocationTitle = (locationId: string) => {
    switch (locationId) {
      case 'madain-saleh':
        return 'مدائن صالح';
      case 'historic-jeddah':
        return 'جدة التاريخية';
      case 'hail-rock-art':
        return 'نقوش حائل';
      default:
        return 'الألعاب المصغرة';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-8">
        <div className="flex items-center gap-3">
          {getLocationIcon(locationId)}
          <div>
            <h2 className="text-2xl font-bold text-primary-900 title-font">
              {getLocationTitle(locationId)}
            </h2>
            <p className="text-gray-600 mt-1 body-font">
              اكتشف الألعاب والتحديات المتنوعة
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <GameAudioControls gameType="memory" />
          {onClose && (
            <button
              onClick={onClose}
              className="game-btn game-btn-secondary"
            >
              <Flag className="w-5 h-5" />
              <span>عودة</span>
            </button>
          )}
        </div>
      </div>

      {!showGameModal ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {currentGames.map((game) => (
            <motion.div
              key={game.id}
              whileHover={{ scale: game.unlocked ? 1.02 : 1 }}
              className={`bg-white rounded-xl shadow-md overflow-hidden ${
                !game.unlocked && 'opacity-50'
              }`}
            >
              {game.imageUrl && (
                <div className="relative h-48">
                  <img
                    src={game.imageUrl}
                    alt={game.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white bg-opacity-90 px-3 py-1 rounded-full">
                    <div className="flex items-center gap-1">
                      <Trophy className="w-4 h-4 text-primary-500" />
                      <span className="text-sm font-bold">{game.points}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold title-font">{game.title}</h3>
                  <div className="flex items-center gap-1">
                    <Timer className="w-4 h-4" />
                    <span className="text-sm">{Math.floor(game.timeLimit / 60)} دقيقة</span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-4 body-font">{game.description}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className={`w-4 h-4 ${
                      game.difficulty === 'easy' ? 'text-green-500' :
                      game.difficulty === 'medium' ? 'text-secondary-400' :
                      'text-red-500'
                    }`} />
                    <span className="text-sm font-medium body-font">
                      {game.difficulty === 'easy' && 'سهل'}
                      {game.difficulty === 'medium' && 'متوسط'}
                      {game.difficulty === 'hard' && 'صعب'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-primary-500" />
                    <span className="text-sm body-font">موسيقى</span>
                  </div>
                </div>

                <button
                  className="game-btn game-btn-primary w-full mt-4"
                  onClick={() => handleGameStart(game)}
                >
                  <Gift className="w-5 h-5" />
                  <span>ابدأ اللعبة</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div>
          {selectedGame === 'pattern-matching' && (
            <PatternMatching onComplete={handleGameComplete} />
          )}
          {selectedGame === 'light-maze' && (
            <LightMaze onComplete={handleGameComplete} />
          )}
          {selectedGame === 'dancing-letters' && (
            <DancingLetters onComplete={handleGameComplete} />
          )}
          {selectedGame === 'heritage-quiz' && (
            <HeritageQuiz
              locationId={locationId}
              timeLimit={600}
              onComplete={handleGameComplete}
              onSkip={() => {
                setShowGameModal(false);
                setSelectedGame(null);
              }}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default MiniGames;