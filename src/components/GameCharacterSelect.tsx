import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Crown, Star, Heart, Book, Map, Award, Palette } from 'lucide-react';

interface Character {
  id: string;
  name: string;
  type: 'guide' | 'artist' | 'historian';
  level: number;
  description: string;
  abilities: string[];
  image: string;
  unlocked: boolean;
}

interface GameCharacterSelectProps {
  characters: Character[];
  onSelect: (characterId: string) => void;
  selectedCharacterId?: string;
}

const GameCharacterSelect: React.FC<GameCharacterSelectProps> = ({
  characters,
  onSelect,
  selectedCharacterId,
}) => {
  const [selectedTab, setSelectedTab] = useState<'guide' | 'artist' | 'historian'>('guide');

  const getCharacterIcon = (type: string) => {
    switch (type) {
      case 'guide':
        return <Map className="w-6 h-6 text-primary-500" />;
      case 'artist':
        return <Palette className="w-6 h-6 text-primary-500" />;
      case 'historian':
        return <Book className="w-6 h-6 text-primary-500" />;
      default:
        return <User className="w-6 h-6 text-primary-500" />;
    }
  };

  const getCharacterAbilityIcon = (ability: string) => {
    if (ability.includes('مرشد')) return <Map className="w-4 h-4" />;
    if (ability.includes('فن')) return <Palette className="w-4 h-4" />;
    if (ability.includes('معرفة')) return <Book className="w-4 h-4" />;
    if (ability.includes('نقاط')) return <Star className="w-4 h-4" />;
    return <Award className="w-4 h-4" />;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 title-font">اختر شخصيتك</h2>

      <div className="flex gap-4 mb-6">
        {['guide', 'artist', 'historian'].map((type) => (
          <button
            key={type}
            onClick={() => setSelectedTab(type as any)}
            className={`flex-1 p-4 rounded-lg transition-colors ${
              selectedTab === type
                ? 'bg-primary-100 text-primary-900'
                : 'hover:bg-gray-100'
            }`}
          >
            <div className="flex flex-col items-center gap-2">
              {getCharacterIcon(type)}
              <span className="font-medium title-font">
                {type === 'guide' && 'المرشد'}
                {type === 'artist' && 'الفنان'}
                {type === 'historian' && 'المؤرخ'}
              </span>
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {characters
          .filter((char) => char.type === selectedTab)
          .map((character) => (
            <motion.div
              key={character.id}
              whileHover={{ scale: character.unlocked ? 1.02 : 1 }}
              className={`relative rounded-lg overflow-hidden shadow-md ${
                !character.unlocked && 'opacity-50 grayscale'
              }`}
            >
              <div className="relative h-48">
                <img
                  src={character.image}
                  alt={character.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="text-xl font-bold title-font">{character.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Crown className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">المستوى {character.level}</span>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <p className="text-gray-600 mb-4 body-font">{character.description}</p>

                <div className="space-y-2 mb-4">
                  <h4 className="font-semibold title-font">القدرات الخاصة:</h4>
                  {character.abilities.map((ability, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      {getCharacterAbilityIcon(ability)}
                      <span className="text-gray-600 body-font">{ability}</span>
                    </div>
                  ))}
                </div>

                <button
                  className={`w-full py-2 px-4 rounded-lg flex items-center justify-center gap-2 ${
                    character.unlocked
                      ? selectedCharacterId === character.id
                        ? 'bg-green-500 text-white'
                        : 'bg-primary-500 text-white hover:bg-primary-600'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  }`}
                  onClick={() => character.unlocked && onSelect(character.id)}
                  disabled={!character.unlocked}
                >
                  {character.unlocked ? (
                    selectedCharacterId === character.id ? (
                      <>
                        <Award className="w-5 h-5" />
                        <span>تم الاختيار</span>
                      </>
                    ) : (
                      <>
                        <User className="w-5 h-5" />
                        <span>اختر الشخصية</span>
                      </>
                    )
                  ) : (
                    <>
                      <Lock className="w-5 h-5" />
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

export default GameCharacterSelect;