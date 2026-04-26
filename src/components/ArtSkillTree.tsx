import React from 'react';
import { motion } from 'framer-motion';
import { Palette, Brush, Star, Book, Heart, Award } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  icon: React.ReactNode;
  requirements: string[];
  unlocked: boolean;
}

interface ArtSkillTreeProps {
  skills: Skill[];
  onSkillSelect: (skillId: string) => void;
}

const ArtSkillTree: React.FC<ArtSkillTreeProps> = ({ skills, onSkillSelect }) => {
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-6 title-font">شجرة المهارات الفنية</h3>
      
      <div className="grid grid-cols-3 gap-6">
        {skills.map((skill) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.05 }}
            className={`p-4 rounded-lg cursor-pointer transition-colors ${
              skill.unlocked
                ? 'bg-primary-50 hover:bg-primary-100'
                : 'bg-gray-100 opacity-50 cursor-not-allowed'
            }`}
            onClick={() => skill.unlocked && onSkillSelect(skill.id)}
          >
            <div className="flex items-center gap-3 mb-3">
              {skill.icon}
              <div>
                <h4 className="font-semibold title-font">{skill.name}</h4>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm">المستوى {skill.level}</span>
                </div>
              </div>
            </div>
            
            <p className="text-sm text-gray-600 mb-3 body-font">{skill.description}</p>
            
            {skill.requirements.length > 0 && (
              <div className="space-y-1">
                <span className="text-xs font-medium text-gray-500 block title-font">المتطلبات:</span>
                {skill.requirements.map((req, index) => (
                  <div key={index} className="flex items-center gap-1 text-xs text-gray-600">
                    <div className="w-1 h-1 bg-primary-500 rounded-full" />
                    <span className="body-font">{req}</span>
                  </div>
                ))}
              </div>
            )}
            
            {!skill.unlocked && (
              <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
                <Award className="w-4 h-4" />
                <span className="body-font">مغلق - أكمل المتطلبات للفتح</span>
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ArtSkillTree;