import React from 'react';
import { motion } from 'framer-motion';

interface GalleryStory {
  id: string;
  title: string;
  description: string;
  image: string;
}

const stories: GalleryStory[] = [
  {
    id: 'future-heroes',
    title: 'أبطال المستقبل',
    description: 'مجموعة أطفال سعوديين يرتدون زي الطبيب والمهندس والمعلم، يقفون أمام علم المملكة',
    image: '/assets/gallery-stories/saudi_future_heroes_1777141989548.png'
  },
  {
    id: 'little-daughters',
    title: 'بنات الوطن الصغيرات',
    description: 'بنت سعودية ترتدي عباءة خضراء مزخرفة بالنقوش التراثية، تمسك بكتاب يحمل شعار المملكة',
    image: '/assets/gallery-stories/saudi_girl_book_1777142014628.png'
  },
  {
    id: 'learn-innovate',
    title: 'تعلم وابتكر',
    description: 'طفل سعودي أمام جهاز لوحي يظهر ألعاب تعليمية وأدوات رسم',
    image: '/assets/gallery-stories/saudi_boy_tablet_1777142028839.png'
  },
  {
    id: 'watan-colors',
    title: 'ألوان وطني',
    description: 'طفلان يرسمان معاً معالم المملكة (الدرعية، العلا، وبرج المملكة) بألوان زاهية',
    image: '/assets/gallery-stories/saudi_kids_drawing_1777142043663.png'
  },
  {
    id: 'heritage',
    title: 'تراثنا الجميل',
    description: 'مشهد يعرض قلعة تراثية وجمل في الصحراء، وطفل ينظر إليها بإعجاب',
    image: '/assets/gallery-stories/saudi_boy_castle_1777142059259.png'
  },
  {
    id: 'national-pride',
    title: 'الطفل والفخر الوطني',
    description: 'طفل سعودي يرفع علم المملكة بابتسامة، في خلفية مليئة بالغيوم الخضراء وشعار النخلة والسيفين',
    image: '/assets/gallery-stories/saudi_boy_flag_1777142076556.png'
  }
];

const ArtFestival = () => {
  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header Container matching the green style */}
      <div className="bg-primary-600 rounded-b-[40px] px-6 py-10 shadow-lg text-center relative overflow-hidden">
        {/* Subtle background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/10 rounded-full blur-xl -ml-6 -mb-6 pointer-events-none"></div>
        
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-extrabold text-white mb-3 drop-shadow-md title-font"
        >
          معرض وطن الصغير
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary-50 text-sm md:text-lg max-w-2xl mx-auto body-font leading-relaxed"
        >
          اكتشف قصص أطفال المملكة وأحلامهم الوطنية من خلال معرضنا التعليمي
        </motion.p>
      </div>

      {/* Stories Feed */}
      <div className="max-w-2xl mx-auto px-4 mt-8 space-y-8">
        {stories.map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white rounded-[32px] shadow-sm overflow-hidden border-2 border-gray-100 hover:border-primary-100 transition-colors"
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

export default ArtFestival;