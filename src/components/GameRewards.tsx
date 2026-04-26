import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Gift, Crown, Sparkles, Heart } from 'lucide-react';

interface Reward {
  id: string;
  name: string;
  description: string;
  type: 'character' | 'item' | 'achievement';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  unlocked: boolean;
  image?: string;
}

interface GameRewardsProps {
  rewards: Reward[];
  onRewardSelect: (rewardId: string) => void;
}

const GameRewards: React.FC<GameRewardsProps> = ({ rewards, onRewardSelect }) => {
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'bg-gradient-to-r from-secondary-300 via-secondary-400 to-secondary-500';
      case 'epic':
        return 'bg-gradient-to-r from-purple-400 via-purple-500 to-purple-600';
      case 'rare':
        return 'bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600';
      default:
        return 'bg-gradient-to-r from-gray-400 via-gray-500 to-gray-600';
    }
  };

  const getRarityIcon = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return <Crown className="w-5 h-5 text-secondary-400" />;
      case 'epic':
        return <Sparkles className="w-5 h-5 text-purple-400" />;
      case 'rare':
        return <Star className="w-5 h-5 text-blue-400" />;
      default:
        return <Gift className="w-5 h-5 text-gray-400" />;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 title-font">المكافآت والإنجازات</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {rewards.map((reward) => (
          <motion.div
            key={reward.id}
            whileHover={{ scale: reward.unlocked ? 1.02 : 1 }}
            className={`relative rounded-xl overflow-hidden shadow-md ${
              !reward.unlocked && 'opacity-50 grayscale'
            }`}
          >
            <div className={`${getRarityColor(reward.rarity)} h-2`} />
            
            <div className="p-4">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg title-font">{reward.name}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    {getRarityIcon(reward.rarity)}
                    <span className="text-sm text-gray-600 body-font">
                      {reward.rarity === 'legendary' && 'أسطوري'}
                      {reward.rarity === 'epic' && 'نادر جداً'}
                      {reward.rarity === 'rare' && 'نادر'}
                      {reward.rarity === 'common' && 'شائع'}
                    </span>
                  </div>
                </div>
                {reward.type === 'character' && (
                  <div className="bg-red-100 text-red-600 px-2 py-1 rounded-full flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    <span className="text-sm">شخصية</span>
                  </div>
                )}
              </div>

              {reward.image && (
                <div className="relative aspect-square mb-4">
                  <img
                    src={reward.image}
                    alt={reward.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  {!reward.unlocked && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <Gift className="w-12 h-12 text-white opacity-75" />
                    </div>
                  )}
                </div>
              )}

              <p className="text-gray-600 text-sm mb-4 body-font">{reward.description}</p>

              <button
                className={`w-full py-2 px-4 rounded-xl flex items-center justify-center gap-2 ${
                  reward.unlocked
                    ? 'bg-primary-500 text-white hover:bg-primary-600'
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
                onClick={() => reward.unlocked && onRewardSelect(reward.id)}
                disabled={!reward.unlocked}
              >
                {reward.unlocked ? (
                  <>
                    <Trophy className="w-5 h-5" />
                    <span>عرض المكافأة</span>
                  </>
                ) : (
                  <>
                    <Gift className="w-5 h-5" />
                    <span>مغلق</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default GameRewards;