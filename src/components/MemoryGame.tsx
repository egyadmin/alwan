import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Timer, Star, RefreshCw } from 'lucide-react';

interface Card {
  id: string;
  imageUrl: string;
  isFlipped: boolean;
  isMatched: boolean;
}

interface MemoryGameProps {
  artPeriod: string;
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
}

const MemoryGame: React.FC<MemoryGameProps> = ({ artPeriod, difficulty, onComplete }) => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [startTime] = useState(Date.now());
  const [isComplete, setIsComplete] = useState(false);

  const artImages = {
    'nabataean': [
      '/assets/landmarks/landmark_madain_saleh_1777142856006.png',
      '/assets/landmarks/landmark_alula_1777142884592.png',
      '/assets/game-levels/level_diriyah_secrets_1777143491149.png',
      '/assets/characters/char_reem_1777143575561.png',
      '/assets/characters/char_lammah_1777143562848.png',
      '/assets/stickers/sticker_word1_1777143801367.png',
    ],
    'islamic': [
      '/assets/game-levels/level_pattern_world_1777143477027.png',
      '/assets/game-levels/level_mishkat_light_1777143518997.png',
      '/assets/stickers/sticker_circle1_1777143733641.png',
      '/assets/stickers/sticker_square1_1777143749396.png',
      '/assets/stickers/sticker_triangle1_1777143761493.png',
      '/assets/characters/char_noor_1777143601336.png',
    ],
  };

  const getCardCount = () => {
    switch (difficulty) {
      case 'easy':
        return 8;
      case 'medium':
        return 12;
      case 'hard':
        return 16;
      default:
        return 8;
    }
  };

  useEffect(() => {
    initializeGame();
  }, [artPeriod, difficulty]);

  const initializeGame = () => {
    const cardCount = getCardCount();
    const selectedImages = artImages[artPeriod as keyof typeof artImages]
      .slice(0, cardCount / 2);

    const cardPairs = [...selectedImages, ...selectedImages]
      .map((imageUrl, index) => ({
        id: `card-${index}`,
        imageUrl,
        isFlipped: false,
        isMatched: false,
      }))
      .sort(() => Math.random() - 0.5);

    setCards(cardPairs);
    setFlippedCards([]);
    setMoves(0);
    setIsComplete(false);
  };

  const handleCardClick = (index: number) => {
    if (
      flippedCards.length === 2 ||
      cards[index].isFlipped ||
      cards[index].isMatched
    ) {
      return;
    }

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newFlippedCards = [...flippedCards, index];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(moves + 1);
      checkMatch(newFlippedCards);
    }
  };

  const checkMatch = (flippedIndices: number[]) => {
    const [firstIndex, secondIndex] = flippedIndices;
    
    setTimeout(() => {
      const newCards = [...cards];
      
      if (cards[firstIndex].imageUrl === cards[secondIndex].imageUrl) {
        newCards[firstIndex].isMatched = true;
        newCards[secondIndex].isMatched = true;
        
        if (newCards.every(card => card.isMatched)) {
          handleGameComplete();
        }
      } else {
        newCards[firstIndex].isFlipped = false;
        newCards[secondIndex].isFlipped = false;
      }
      
      setCards(newCards);
      setFlippedCards([]);
    }, 1000);
  };

  const handleGameComplete = () => {
    setIsComplete(true);
    const timeTaken = (Date.now() - startTime) / 1000;
    const score = calculateScore(timeTaken, moves);
    onComplete(score);
  };

  const calculateScore = (time: number, totalMoves: number) => {
    const baseScore = 1000;
    const timeDeduction = Math.floor(time / 2);
    const movesDeduction = totalMoves * 10;
    return Math.max(0, baseScore - timeDeduction - movesDeduction);
  };

  const gridCols = Math.sqrt(cards.length);

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Timer className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{Math.floor((Date.now() - startTime) / 1000)} ثانية</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{moves} حركة</span>
          </div>
        </div>
        <button className="btn-secondary" onClick={initializeGame}>
          <RefreshCw className="w-5 h-5" />
          <span>إعادة اللعب</span>
        </button>
      </div>

      <div
        className="grid gap-4"
        style={{
          gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
        }}
      >
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            className={`aspect-square rounded-lg cursor-pointer ${
              card.isFlipped || card.isMatched ? '' : 'bg-primary-100'
            }`}
            onClick={() => handleCardClick(index)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {(card.isFlipped || card.isMatched) && (
              <img
                src={card.imageUrl}
                alt="Card"
                className="w-full h-full object-cover rounded-lg"
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MemoryGame;