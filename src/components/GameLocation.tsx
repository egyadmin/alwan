import React from 'react';
import { motion } from 'framer-motion';
import { Star, Lock, Flag, Map, Award } from 'lucide-react';

interface GameLocationProps {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  completed: boolean;
  stars: number;
  totalStars: number;
  image?: string;
  onSelect: () => void;
}

const GameLocation: React.FC<GameLocationProps> = ({
  id,
  name,
  description,
  unlocked,
  completed,
  stars,
  totalStars,
  image,
  onSelect,
}) => {
  const defaultImage = '/assets/game-levels/level_diriyah_secrets_1777143491149.png';

  return (
    <motion.div
      whileHover={{ scale: unlocked ? 1.02 : 1 }}
      className={`bg-white rounded-xl shadow-md overflow-hidden ${
        !unlocked && 'opacity-50'
      }`}
      onClick={unlocked ? onSelect : undefined}
    >
      <div className="relative">
        <img
          src={image || defaultImage}
          alt={name}
          className="w-full h-48 object-cover"
        />
        {completed && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span>مكتمل</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold title-font">{name}</h3>
          <div className="flex items-center gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < stars ? 'text-secondary-400 star-filled' : 'text-gray-300 star-empty'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-gray-600 mb-4 text-sm body-font">{description}</p>

        <div className="flex items-center justify-between text-sm mb-4">
          <div className="flex items-center gap-2">
            <Map className="w-4 h-4 text-primary-500" />
            <span className="body-font">موقع تراثي</span>
          </div>
          <div className="flex items-center gap-1">
            <Flag className="w-4 h-4 text-primary-500" />
            <span className="body-font">{totalStars} نجمة</span>
          </div>
        </div>

        <button
          className={`game-btn w-full ${
            unlocked ? 'game-btn-primary' : 'game-btn-disabled'
          }`}
          onClick={unlocked ? onSelect : undefined}
          disabled={!unlocked}
        >
          {unlocked ? (
            'ابدأ المغامرة'
          ) : (
            <div className="flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" />
              <span>مغلق</span>
            </div>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default GameLocation;