import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Star, Book, Map, Award } from 'lucide-react';

interface TimelineEvent {
  id: string;
  year: string;
  title: string;
  description: string;
  image: string;
  achievements: string[];
  unlocked: boolean;
}

interface ArtisticTimelineProps {
  events: TimelineEvent[];
  onEventSelect: (eventId: string) => void;
}

const ArtisticTimeline: React.FC<ArtisticTimelineProps> = ({ events, onEventSelect }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-8 title-font">الخط الزمني للفن السعودي</h2>
      
      <div className="relative">
        <div className="absolute right-9 top-0 bottom-0 w-0.5 bg-primary-200" />

        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`relative mb-8 pr-12 ${
              !event.unlocked && 'opacity-50'
            }`}
          >
            <div className="absolute right-0 top-0 w-[74px] h-[74px] rounded-full bg-white shadow-md flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary-100 flex items-center justify-center">
                <Clock className="w-8 h-8 text-primary-500" />
              </div>
            </div>

            <div
              className={`bg-white rounded-lg shadow-md overflow-hidden ${
                event.unlocked && 'cursor-pointer hover:shadow-lg transition-shadow'
              }`}
              onClick={() => event.unlocked && onEventSelect(event.id)}
            >
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-48 object-cover"
              />
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold title-font">{event.title}</h3>
                    <span className="text-sm text-gray-500 body-font">{event.year}</span>
                  </div>
                  {event.unlocked ? (
                    <div className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      <Award className="w-4 h-4" />
                      <span className="text-sm">مفتوح</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-1 bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                      <Map className="w-4 h-4" />
                      <span className="text-sm">مغلق</span>
                    </div>
                  )}
                </div>

                <p className="text-gray-600 mb-4 body-font">{event.description}</p>

                {event.achievements.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="font-semibold text-sm title-font">الإنجازات المتاحة:</h4>
                    {event.achievements.map((achievement, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 text-sm"
                      >
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-gray-600 body-font">{achievement}</span>
                      </div>
                    ))}
                  </div>
                )}

                {event.unlocked && (
                  <button className="btn-primary w-full mt-4">
                    <Book className="w-5 h-5" />
                    <span>اكتشف المزيد</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ArtisticTimeline;