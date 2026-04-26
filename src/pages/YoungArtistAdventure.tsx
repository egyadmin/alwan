import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Gamepad, Star, Map, Palette, Book, Trophy, 
  Heart, Crown, Sparkles, Gift, Flag, Users,
  Image as ImageIcon, Music
} from 'lucide-react';
import GameLevels from '../components/GameLevels';
import ArtChallenges from '../components/ArtChallenges';
import MiniGames from '../components/MiniGames';
import GameProgress from '../components/GameProgress';
import DailyChallenge from '../components/DailyChallenge';
import FamilyMode from '../components/FamilyMode';
import LiveAlbum from '../components/LiveAlbum';
import PrintStudio from '../components/PrintStudio';
import useGameStore from '../store/gameStore';
import PageHero from '../components/PageHero';

const YoungArtistAdventure = () => {
  const [activeTab, setActiveTab] = useState<'adventure' | 'daily' | 'family' | 'album' | 'print'>('adventure');
  const [showMiniGames, setShowMiniGames] = useState(false);
  const [showChallenges, setShowChallenges] = useState(false);
  
  const { 
    levels,
    totalStars, 
    currentLevel,
    characters,
    achievements,
    selectLevel,
    completeChallenge,
    updateLevelStars,
    addStars,
  } = useGameStore();

  const handleGameComplete = (levelId: string, challengeId: string, score: number) => {
    completeChallenge(levelId, challengeId);
    addStars(Math.floor(score / 10));
    
    const level = levels.find(l => l.id === levelId);
    if (level) {
      const completedChallenges = level.challenges.filter(c => c.completed).length;
      const totalChallenges = level.challenges.length;
      const stars = Math.floor((completedChallenges / totalChallenges) * 3);
      updateLevelStars(levelId, stars);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'daily':
        return <DailyChallenge />;
      case 'family':
        return <FamilyMode />;
      case 'album':
        return <LiveAlbum />;
      case 'print':
        return <PrintStudio />;
      default:
        return (
          <>
            <GameProgress
              level={currentLevel}
              totalStars={totalStars}
              completedLocations={levels.filter(l => l.completed).length}
              totalLocations={levels.length}
              unlockedCharacters={characters.filter(c => c.unlocked).length}
              totalCharacters={characters.length}
              achievements={achievements}
            />

            <div className="mt-12">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-4 md:mb-6">
                <h2 className="text-xl md:text-2xl font-bold title-font">اختر مغامرتك</h2>
                <div className="flex gap-2 md:gap-4">
                  <button
                    className="btn-secondary"
                    onClick={() => setShowChallenges(true)}
                  >
                    <Star className="w-5 h-5" />
                    <span>التحديات الفنية</span>
                  </button>
                  <button className="btn-primary">
                    <Map className="w-5 h-5" />
                    <span>اكتشف المزيد</span>
                  </button>
                </div>
              </div>

              {!showMiniGames && !showChallenges ? (
                <GameLevels
                  levels={levels}
                  onLevelSelect={(levelId) => {
                    selectLevel(levelId);
                    setShowMiniGames(true);
                  }}
                />
              ) : showChallenges ? (
                <>
                  <button
                    className="btn-secondary mb-6"
                    onClick={() => setShowChallenges(false)}
                  >
                    <Map className="w-5 h-5" />
                    <span>عودة للخريطة</span>
                  </button>
                  <ArtChallenges
                    onComplete={(challengeId, score) => {
                      const currentLevelId = levels.find(l => !l.completed)?.id;
                      if (currentLevelId) {
                        handleGameComplete(currentLevelId, challengeId, score);
                      }
                    }}
                  />
                </>
              ) : (
                <>
                  <button
                    className="btn-secondary mb-6"
                    onClick={() => setShowMiniGames(false)}
                  >
                    <Map className="w-5 h-5" />
                    <span>عودة للخريطة</span>
                  </button>
                  <MiniGames
                    locationId={levels.find(l => !l.completed)?.id || ''}
                    onGameComplete={(gameId, score) => {
                      const currentLevelId = levels.find(l => !l.completed)?.id;
                      if (currentLevelId) {
                        handleGameComplete(currentLevelId, gameId, score);
                      }
                    }}
                  />
                </>
              )}
            </div>
          </>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-lg shadow-lg p-3 md:p-6"
      >
        {/* Hero Header */}
        <PageHero 
          title="أبطال المستقبل" 
          description="مغامرة التلوين والرسم" 
          imageUrl="/assets/gallery-stories/saudi_future_heroes_1777141989548.png" 
        />

        {/* Navigation Tabs */}
        {/* Navigation Tabs */}
        <div className="flex gap-2 md:gap-4 mb-4 md:mb-8 mobile-scroll-tabs">
          <button
            className={`btn-secondary ${activeTab === 'adventure' ? 'bg-primary-100' : ''}`}
            onClick={() => setActiveTab('adventure')}
          >
            <Gamepad className="w-4 md:w-5 h-4 md:h-5" />
            <span>المغامرة</span>
          </button>
          <button
            className={`btn-secondary ${activeTab === 'daily' ? 'bg-primary-100' : ''}`}
            onClick={() => setActiveTab('daily')}
          >
            <Star className="w-4 md:w-5 h-4 md:h-5" />
            <span>تحدي اليوم</span>
          </button>
          <button
            className={`btn-secondary ${activeTab === 'family' ? 'bg-primary-100' : ''}`}
            onClick={() => setActiveTab('family')}
          >
            <Users className="w-4 md:w-5 h-4 md:h-5" />
            <span>العائلة</span>
          </button>
          <button
            className={`btn-secondary ${activeTab === 'album' ? 'bg-primary-100' : ''}`}
            onClick={() => setActiveTab('album')}
          >
            <Music className="w-4 md:w-5 h-4 md:h-5" />
            <span>الألبوم</span>
          </button>
          <button
            className={`btn-secondary ${activeTab === 'print' ? 'bg-primary-100' : ''}`}
            onClick={() => setActiveTab('print')}
          >
            <ImageIcon className="w-4 md:w-5 h-4 md:h-5" />
            <span>الطباعة</span>
          </button>
        </div>

        {renderContent()}
      </motion.div>
    </div>
  );
};

export default YoungArtistAdventure;