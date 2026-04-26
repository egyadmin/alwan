import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  description: string;
  imageUrl: string;
}

const PageHero: React.FC<PageHeroProps> = ({ title, description, imageUrl }) => {
  useEffect(() => {
    // Play a magical sound effect when entering the page
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2000/2000-preview.mp3');
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio play failed:', e));
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: -20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, type: 'spring', bounce: 0.4 }}
      className="relative w-full h-48 md:h-64 rounded-[32px] overflow-hidden mb-8 mt-2 shadow-lg group mobile-hero"
    >
      <motion.img 
        initial={{ scale: 1.15 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
        src={imageUrl} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      />
      
      {/* Soft gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col justify-end p-6 md:p-8 text-white">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-2xl md:text-3xl font-bold title-font mb-2 drop-shadow-md"
        >
          {title}
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="body-font text-sm md:text-base opacity-90 drop-shadow-md"
        >
          {description}
        </motion.p>
      </div>

      {/* Magical sparkles overlay effect */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent pointer-events-none"
      />
    </motion.div>
  );
};

export default PageHero;
