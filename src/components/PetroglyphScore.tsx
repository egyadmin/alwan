import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Award, Target } from 'lucide-react';

interface PetroglyphScoreProps {
  score: number;
  accuracy: number;
  completion: number;
  achievements: string[];
}

const PetroglyphScore: React.FC<PetroglyphScoreProps> = ({
  score,
  accuracy,
  completion,
  achievements,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-6 h-6 text-yellow-500" />
          <h3 className="text-lg font-semibold title-font">النتيجة</h3>
        </div>
        <div className="text-2xl font-bold text-primary-600">{score}</div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-gray-600 body-font">الدقة</span>
            <span className="text-sm font-medium text-primary-600">{accuracy}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${accuracy}%` }}
            />
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-medium text-gray-600 body-font">اكتمال المستوى</span>
            <span className="text-sm font-medium text-primary-600">{completion}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${completion}%` }}
            />
          </div>
        </div>

        {achievements.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-semibold mb-2 title-font">الإنجازات المكتسبة</h4>
            <div className="space-y-2">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-2 bg-primary-50 p-2 rounded-lg"
                >
                  <Award className="w-4 h-4 text-primary-500" />
                  <span className="text-sm text-primary-700 body-font">{achievement}</span>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetroglyphScore;