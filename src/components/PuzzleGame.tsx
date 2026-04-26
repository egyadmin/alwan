import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { Shuffle, CheckCircle, RefreshCw, Trophy, Star, Eye, EyeOff } from 'lucide-react';
import Confetti from 'react-confetti';

interface PuzzlePiece {
  id: string;
  index: number;
  imageUrl: string;
  correctIndex: number;
}

interface PuzzleGameProps {
  imageUrl: string;
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
}

const PuzzleGame: React.FC<PuzzleGameProps> = ({
  imageUrl,
  difficulty,
  onComplete,
}) => {
  const [pieces, setPieces] = useState<PuzzlePiece[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [moves, setMoves] = useState(0);
  const [startTime] = useState(Date.now());
  const [showConfetti, setShowConfetti] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [showReference, setShowReference] = useState(true);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const getPieceCount = () => {
    switch (difficulty) {
      case 'easy':
        return { rows: 2, cols: 2 }; // 4 pieces
      case 'medium':
        return { rows: 3, cols: 3 }; // 9 pieces
      case 'hard':
        return { rows: 4, cols: 4 }; // 16 pieces
      default:
        return { rows: 2, cols: 2 };
    }
  };

  useEffect(() => {
    const img = new Image();
    img.onload = () => {
      setImageLoaded(true);
      setImageDimensions({ width: img.width, height: img.height });
      initializePuzzle();
    };
    img.src = imageUrl;
  }, [imageUrl, difficulty]);

  const initializePuzzle = () => {
    const { rows, cols } = getPieceCount();
    const totalPieces = rows * cols;
    const initialPieces: PuzzlePiece[] = [];

    for (let i = 0; i < totalPieces; i++) {
      initialPieces.push({
        id: `piece-${i}`,
        index: i,
        imageUrl: imageUrl,
        correctIndex: i,
      });
    }

    // Shuffle pieces ensuring at least one piece is in wrong position
    let shuffledPieces;
    do {
      shuffledPieces = [...initialPieces]
        .sort(() => Math.random() - 0.5)
        .map((piece, index) => ({ ...piece, index }));
    } while (shuffledPieces.every((piece, index) => piece.correctIndex === index));

    setPieces(shuffledPieces);
    setIsComplete(false);
    setMoves(0);
    setShowConfetti(false);
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const newPieces = Array.from(pieces);
    const [reorderedItem] = newPieces.splice(result.source.index, 1);
    newPieces.splice(result.destination.index, 0, reorderedItem);

    // Update indices
    const updatedPieces = newPieces.map((piece, index) => ({
      ...piece,
      index,
    }));

    setPieces(updatedPieces);
    setMoves(moves + 1);
    checkCompletion(updatedPieces);
  };

  const checkCompletion = (currentPieces: PuzzlePiece[]) => {
    const isCorrect = currentPieces.every((piece) => piece.index === piece.correctIndex);

    if (isCorrect && !isComplete) {
      setIsComplete(true);
      setShowConfetti(true);
      const score = calculateScore();
      onComplete(score);
      setTimeout(() => setShowConfetti(false), 3000);
    }
  };

  const calculateScore = () => {
    const timeBonus = Math.max(0, 1000 - Math.floor((Date.now() - startTime) / 1000));
    const movesPenalty = moves * 10;
    const difficultyBonus = {
      easy: 0,
      medium: 500,
      hard: 1000,
    }[difficulty];
    return Math.max(100, 1000 + timeBonus - movesPenalty + (difficultyBonus || 0));
  };

  const { rows, cols } = getPieceCount();
  const pieceStyle = (piece: PuzzlePiece) => {
    const row = Math.floor(piece.correctIndex / cols);
    const col = piece.correctIndex % cols;
    return {
      width: `${100 / cols}%`,
      paddingBottom: `${100 / cols}%`,
      backgroundImage: `url(${piece.imageUrl})`,
      backgroundSize: `${cols * 100}%`,
      backgroundPosition: `${(col * 100) / (cols - 1)}% ${(row * 100) / (rows - 1)}%`,
    };
  };

  if (!imageLoaded) {
    return (
      <div className="flex items-center justify-center h-64 bg-gray-100 rounded-lg">
        <div className="text-gray-500 animate-pulse">جاري تحميل الصورة...</div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Trophy className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{moves} حركة</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{calculateScore()} نقطة</span>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            className="btn-secondary"
            onClick={() => setShowReference(!showReference)}
          >
            {showReference ? (
              <>
                <EyeOff className="w-5 h-5" />
                <span>إخفاء النموذج</span>
              </>
            ) : (
              <>
                <Eye className="w-5 h-5" />
                <span>إظهار النموذج</span>
              </>
            )}
          </button>
          <button 
            className="btn-secondary"
            onClick={initializePuzzle}
          >
            <RefreshCw className="w-5 h-5" />
            <span>إعادة اللعب</span>
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div 
          ref={containerRef}
          className="relative aspect-square w-full bg-gray-100 rounded-lg overflow-hidden"
        >
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="puzzle" direction="horizontal">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="w-full h-full grid"
                  style={{
                    gridTemplateColumns: `repeat(${cols}, 1fr)`,
                    gap: '2px',
                  }}
                >
                  {pieces.map((piece, index) => (
                    <Draggable
                      key={piece.id}
                      draggableId={piece.id}
                      index={index}
                      isDragDisabled={isComplete}
                    >
                      {(provided, snapshot) => (
                        <motion.div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`relative ${
                            snapshot.isDragging ? 'z-10' : ''
                          }`}
                          animate={{
                            scale: snapshot.isDragging ? 1.05 : 1,
                            zIndex: snapshot.isDragging ? 1 : 0,
                            rotate: snapshot.isDragging ? 2 : 0,
                          }}
                        >
                          <div
                            className="absolute inset-0 rounded-md shadow-md"
                            style={pieceStyle(piece)}
                          />
                          <div 
                            className={`absolute inset-0 border-2 ${
                              piece.index === piece.correctIndex
                                ? 'border-green-500'
                                : 'border-gray-300'
                            } rounded-md opacity-50`}
                          />
                        </motion.div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        {showReference && (
          <div className="relative aspect-square w-full">
            <img
              src={imageUrl}
              alt="الصورة المرجعية"
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute inset-0 grid rounded-lg overflow-hidden"
              style={{
                gridTemplateColumns: `repeat(${cols}, 1fr)`,
                gap: '1px',
              }}
            >
              {Array.from({ length: rows * cols }).map((_, i) => (
                <div key={i} className="border border-white/30" />
              ))}
            </div>
          </div>
        )}
      </div>

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-center"
        >
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-6 py-3 rounded-lg">
            <CheckCircle className="w-6 h-6" />
            <span className="text-lg font-semibold">أحسنت! لقد أكملت اللغز</span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default PuzzleGame;