import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const stories = [
  {
    id: 'learn-innovate',
    title: 'تعلم وابتكر',
    description: 'طفل سعودي أمام جهاز لوحي يظهر ألعاب تعليمية وأدوات رسم',
    image: '/assets/gallery-stories/saudi_boy_tablet_1777142028839.png',
    path: '/pattern-designer'
  },
  {
    id: 'future-heroes',
    title: 'أبطال المستقبل',
    description: 'مجموعة أطفال سعوديين يرتدون زي الطبيب والمهندس والمعلم، يقفون أمام علم المملكة',
    image: '/assets/gallery-stories/saudi_future_heroes_1777141989548.png',
    path: '/young-artist-adventure'
  },
  {
    id: 'little-daughters',
    title: 'بنات الوطن الصغيرات',
    description: 'بنت سعودية ترتدي عباءة خضراء مزخرفة بالنقوش التراثية، تمسك بكتاب يحمل شعار المملكة',
    image: '/assets/gallery-stories/saudi_girl_book_1777142014628.png',
    path: '/art-time-machine'
  },
  {
    id: 'national-pride',
    title: 'الطفل والفخر الوطني',
    description: 'طفل سعودي يرفع علم المملكة بابتسامة، في خلفية مليئة بالغيوم الخضراء وشعار النخلة والسيفين',
    image: '/assets/gallery-stories/saudi_boy_flag_1777142076556.png',
    path: '/interactive-map'
  }
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-24 relative overflow-x-hidden bg-gray-50 pt-6">
      
      {/* Stories Feed */}
      <div className="max-w-2xl mx-auto px-4 space-y-8">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-[32px] shadow-sm overflow-hidden border-2 border-gray-100 hover:border-primary-100 transition-colors cursor-pointer"
            onClick={() => navigate(story.path)}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-100">
              <img
                src={story.image}
                alt={story.title}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            
            <div className="p-6 md:p-8 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-3 title-font">{story.title}</h2>
              <p className="text-gray-500 text-sm md:text-base leading-relaxed body-font">
                {story.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Home;