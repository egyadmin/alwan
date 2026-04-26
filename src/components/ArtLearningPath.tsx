import React from 'react';
import { motion } from 'framer-motion';
import { Book, Star, Award, Brain, Heart } from 'lucide-react';

interface Skill {
  id: string;
  name: string;
  description: string;
  level: number;
  icon: React.ReactNode;
}

interface LearningPathProps {
  skills: Skill[];
  onSkillClick: (skillId: string) => void;
}

const ArtLearningPath: React.FC<LearningPathProps> = ({ skills, onSkillClick }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-6 title-font">مسار التعلم الفني</h3>
      <div className="space-y-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative"
          >
            <div 
              className="cursor-pointer group"
              onClick={() => onSkillClick(skill.id)}
            >
              <div className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg hover:bg-primary-50 transition-colors">
                <div className="p-3 bg-white rounded-full shadow-sm">
                  {skill.icon}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1 title-font">{skill.name}</h4>
                  <p className="text-sm text-gray-600 mb-2 body-font">{skill.description}</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm font-semibold">{skill.level}%</span>
                </div>
              </div>
            </div>
            {index < skills.length - 1 && (
              <div className="absolute left-7 top-16 bottom-0 w-0.5 bg-gray-200" />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ArtLearningPath;