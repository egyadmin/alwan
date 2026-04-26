import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Crown, Star, Heart, Book, Map, Award, User, Brush } from 'lucide-react';
import { HexColorPicker } from 'react-colorful';

interface CustomizationOption {
  id: string;
  name: string;
  type: 'color' | 'accessory' | 'outfit';
  options: {
    id: string;
    name: string;
    value: string;
    image?: string;
    unlocked: boolean;
  }[];
}

interface GameCharacterCustomizeProps {
  characterId: string;
  options: CustomizationOption[];
  onCustomize: (optionId: string, value: string) => void;
  currentCustomization: { [key: string]: string };
}

const GameCharacterCustomize: React.FC<GameCharacterCustomizeProps> = ({
  characterId,
  options,
  onCustomize,
  currentCustomization,
}) => {
  const [selectedOption, setSelectedOption] = useState<string>(options[0]?.id);
  const [showColorPicker, setShowColorPicker] = useState(false);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-6 title-font">تخصيص الشخصية</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => setSelectedOption(option.id)}
              className={`w-full p-4 rounded-lg text-right transition-colors ${
                selectedOption === option.id
                  ? 'bg-primary-100 text-primary-900'
                  : 'hover:bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-2">
                {option.type === 'color' && <Palette className="w-5 h-5" />}
                {option.type === 'accessory' && <Crown className="w-5 h-5" />}
                {option.type === 'outfit' && <Brush className="w-5 h-5" />}
                <span className="font-medium title-font">{option.name}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="md:col-span-2">
          <div className="bg-gray-50 rounded-lg p-4">
            {options
              .find((opt) => opt.id === selectedOption)
              ?.options.map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: item.unlocked ? 1.02 : 1 }}
                  className={`mb-4 last:mb-0 ${!item.unlocked && 'opacity-50'}`}
                >
                  <div className="flex items-center justify-between p-4 bg-white rounded-lg">
                    <div className="flex items-center gap-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div
                          className="w-12 h-12 rounded-lg"
                          style={{ backgroundColor: item.value }}
                        />
                      )}
                      <div>
                        <h3 className="font-medium title-font">{item.name}</h3>
                        {!item.unlocked && (
                          <p className="text-sm text-gray-500 body-font">
                            أكمل التحديات لفتح هذا العنصر
                          </p>
                        )}
                      </div>
                    </div>
                    <button
                      className={`px-4 py-2 rounded-lg ${
                        currentCustomization[selectedOption] === item.value
                          ? 'bg-green-500 text-white'
                          : item.unlocked
                          ? 'bg-primary-500 text-white hover:bg-primary-600'
                          : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      }`}
                      onClick={() => item.unlocked && onCustomize(selectedOption, item.value)}
                      disabled={!item.unlocked}
                    >
                      {currentCustomization[selectedOption] === item.value ? (
                        <span>مختار</span>
                      ) : (
                        <span>اختيار</span>
                      )}
                    </button>
                  </div>
                </motion.div>
              ))}

            {selectedOption === 'color' && (
              <div className="mt-4">
                <button
                  className="w-full p-4 bg-white rounded-lg text-center"
                  onClick={() => setShowColorPicker(!showColorPicker)}
                >
                  <Palette className="w-6 h-6 mx-auto mb-2" />
                  <span>اختيار لون مخصص</span>
                </button>
                {showColorPicker && (
                  <div className="mt-4">
                    <HexColorPicker
                      color={currentCustomization[selectedOption]}
                      onChange={(color) => onCustomize(selectedOption, color)}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameCharacterCustomize;