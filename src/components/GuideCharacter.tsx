import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const pageMessages: Record<string, string[]> = {
  '/': [
    'مرحباً بك في ألوان وطني! 🎨',
    'هيا نستكشف تراثنا معاً! 🇸🇦',
    'اختر قسم وابدأ المغامرة! ⭐',
  ],
  '/art-festival': [
    'مرحباً! هيا نرسم معاً! 🎨',
    'اختر ألوانك المفضلة! 🌈',
    'أبدع في مهرجان الألوان! ✨',
  ],
  '/petroglyphs': [
    'هذه نقوش أجدادنا القدماء! 📜',
    'هل تعرف ماذا رسموا؟ 🤔',
    'تعلم رسم النقوش معي! ✏️',
  ],
  '/pattern-designer': [
    'صمم زخارف جميلة! 🎨',
    'الزخارف النبطية رائعة! ⭐',
    'جرّب الأشكال المختلفة! 🔷',
  ],
  '/sculpture-studio': [
    'مرحباً بك في استوديو النحت! 🗿',
    'انحت تمثالاً جميلاً! ⚒️',
    'اكتشف فن النحت القديم! 🏛️',
  ],
  '/art-time-machine': [
    'سافر عبر الزمن معي! ⏰',
    'اكتشف فنون الماضي! 🕰️',
    'كل عصر له أسراره! 🔮',
  ],
  '/interactive-map': [
    'هيا نستكشف خريطة المملكة! 🗺️',
    'كم معلمة تعرف؟ 🏰',
    'السعودية مليئة بالكنوز! 💎',
  ],
  '/young-artist-adventure': [
    'أهلاً أيها الفنان الصغير! 🌟',
    'مغامرة ممتعة بانتظارك! 🚀',
    'هل أنت مستعد؟ 💪',
  ],
};

const GuideCharacter = () => {
  const location = useLocation();
  const [currentMessage, setCurrentMessage] = useState(0);
  const [showBubble, setShowBubble] = useState(true);
  const [isMinimized, setIsMinimized] = useState(false);

  const messages = pageMessages[location.pathname] || pageMessages['/'];

  useEffect(() => {
    setCurrentMessage(0);
    setShowBubble(true);
    setIsMinimized(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!showBubble) return;
    const timer = setInterval(() => {
      setCurrentMessage((prev) => (prev + 1) % messages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [showBubble, messages.length]);

  if (isMinimized) {
    return (
      <motion.button
        className="guide-character-minimized"
        onClick={() => setIsMinimized(false)}
        whileTap={{ scale: 0.9 }}
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        <img
          src="/assets/characters/char_lammah_1777143562848.png"
          alt="المرشد"
          className="guide-character-img-small"
        />
      </motion.button>
    );
  }

  return (
    <div className="guide-character-container">
      {/* Speech Bubble */}
      <AnimatePresence mode="wait">
        {showBubble && (
          <motion.div
            key={currentMessage}
            className="guide-speech-bubble"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <p className="guide-speech-text title-font">{messages[currentMessage]}</p>
            <button
              className="guide-close-btn"
              onClick={() => setIsMinimized(true)}
              aria-label="تصغير المرشد"
            >
              ✕
            </button>
            <div className="guide-bubble-arrow" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Character */}
      <motion.div
        className="guide-character-body"
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 2.5, ease: 'easeInOut' }}
        onClick={() => setShowBubble(!showBubble)}
      >
        <img
          src="/assets/characters/char_lammah_1777143562848.png"
          alt="مرشدك سالم"
          className="guide-character-img"
        />
      </motion.div>
    </div>
  );
};

export default GuideCharacter;
