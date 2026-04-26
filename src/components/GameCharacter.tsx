import React from 'react';
import { motion } from 'framer-motion';
import { Star, Heart, Award } from 'lucide-react';

interface GameCharacterProps {
  id: string;
  name: string;
  type: string;
  level: number;
  unlocked: boolean;
  image?: string;
  onSelect?: () => void;
}

const GameCharacter: React.FC<GameCharacterProps> = ({
  id,
  name,
  type,
  level,
  unlocked,
  image,
  onSelect,
}) => {
  const defaultImage = '/assets/characters/char_lammah_1777143562848.png';

  return (
    <motion.div
      whileHover={{ scale: unlocked ? 1.05 : 1 }}
      className={`bg-white rounded-xl shadow-md overflow-hidden ${
        !unlocked && 'opacity-50 grayscale'
      }`}
      onClick={unlocked ? onSelect : undefined}
    >
      <div className="relative">
        <img
          src={image || defaultImage}
          alt={name}
          className="w-full h-48 object-cover"
        />
        {type === 'main' && (
          <div className="absolute top-2 right-2 bg-primary-500 text-white px-3 py-1 rounded-full text-sm">
            شخصية رئيسية
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold title-font">{name}</h3>
          <div className="flex items-center gap-1 bg-primary-50 px-2 py-1 rounded-full">
            <Star className="w-4 h-4 text-primary-500" />
            <span className="text-sm">المستوى {level}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-sm">
          {unlocked ? (
            <>
              <div className="flex items-center gap-1">
                <Heart className="w-4 h-4 text-red-500" />
                <span className="body-font">متاح</span>
              </div>
              <div className="flex items-center gap-1">
                <Award className="w-4 h-4 text-primary-500" />
                <span className="body-font">صديق مخلص</span>
              </div>
            </>
          ) : (
            <span className="text-gray-500 body-font">مغلق - أكمل المهام لفتح هذه الشخصية</span>
          )}
        </div>

        {unlocked && (
          <button
            className="w-full mt-4 btn-primary"
            onClick={onSelect}
          >
            اختر الشخصية
          </button>
        )}
      </div>
    </motion.div>
  );
};

export default GameCharacter;