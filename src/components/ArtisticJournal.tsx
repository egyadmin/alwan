import React from 'react';
import { motion } from 'framer-motion';
import { Book, Star, Clock, Award } from 'lucide-react';

interface JournalEntry {
  id: string;
  date: string;
  title: string;
  description: string;
  achievements: string[];
  skillsGained: {
    name: string;
    progress: number;
  }[];
}

interface ArtisticJournalProps {
  entries: JournalEntry[];
}

const ArtisticJournal: React.FC<ArtisticJournalProps> = ({ entries }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-6 title-font">سجل رحلتك الفنية</h3>
      <div className="space-y-6">
        {entries.map((entry) => (
          <motion.div
            key={entry.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-r-2 border-primary-200 pr-6"
          >
            <div className="relative">
              <div className="absolute right-[-1.75rem] top-0 w-4 h-4 rounded-full bg-primary-500 border-2 border-white" />
              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <Clock className="w-4 h-4" />
                  <span>{entry.date}</span>
                </div>
                <h4 className="text-lg font-semibold title-font">{entry.title}</h4>
                <p className="text-gray-600 mt-2 body-font">{entry.description}</p>
              </div>

              {entry.achievements.length > 0 && (
                <div className="mb-4">
                  <h5 className="font-semibold mb-2 title-font">الإنجازات:</h5>
                  <div className="flex flex-wrap gap-2">
                    {entry.achievements.map((achievement, index) => (
                      <div 
                        key={index}
                        className="flex items-center gap-1 bg-primary-50 px-3 py-1 rounded-full text-sm"
                      >
                        <Award className="w-4 h-4 text-primary-500" />
                        <span className="body-font">{achievement}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h5 className="font-semibold mb-2 title-font">المهارات المكتسبة:</h5>
                <div className="space-y-2">
                  {entry.skillsGained.map((skill, index) => (
                    <div key={index}>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm body-font">{skill.name}</span>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm">{skill.progress}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-primary-500 h-2 rounded-full"
                          style={{ width: `${skill.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ArtisticJournal;