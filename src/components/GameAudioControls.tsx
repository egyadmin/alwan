import React from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { useGameAudio } from '../hooks/useGameAudio';
import { motion } from 'framer-motion';

interface GameAudioControlsProps {
  gameType: 'art' | 'memory' | 'quiz';
}

const GameAudioControls: React.FC<GameAudioControlsProps> = ({ gameType }) => {
  const { isMuted, volume, toggleMute, setVolume } = useGameAudio(gameType);

  return (
    <div className="flex items-center gap-4 bg-primary-50 px-3 py-2 rounded-xl">
      <Music className="w-5 h-5 text-primary-500" />
      <motion.button
        onClick={toggleMute}
        className="p-1 rounded-full hover:bg-white transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-gray-500" />
        ) : (
          <Volume2 className="w-5 h-5 text-primary-500" />
        )}
      </motion.button>
      <input
        type="range"
        min="0"
        max="1"
        step="0.1"
        value={volume}
        onChange={(e) => setVolume(parseFloat(e.target.value))}
        className="w-24 accent-primary-500"
      />
    </div>
  );
};

export default GameAudioControls;