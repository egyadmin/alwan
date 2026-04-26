import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Timer, Star, Book, Award, Flag } from 'lucide-react';
import Confetti from 'react-confetti';

interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  image?: string;
}

interface ArtQuizProps {
  artPeriod: string;
  difficulty: 'easy' | 'medium' | 'hard';
  onComplete: (score: number) => void;
}

const ArtQuiz: React.FC<ArtQuizProps> = ({ artPeriod, difficulty, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const questions: Question[] = [
    {
      id: 'q1',
      text: 'ما هي الخصائص المميزة للفن النبطي؟',
      options: [
        'النقش على الصخور والحجارة',
        'الرسم بالألوان المائية',
        'النحت على الخشب',
        'الرسم على القماش'
      ],
      correctAnswer: 0,
      explanation: 'تميز الفن النبطي بالنقش على الصخور والحجارة، وخاصة في مدائن صالح والبتراء',
      image: '/assets/game-levels/level_pattern_world_1777143477027.png'
    },
    {
      id: 'q2',
      text: 'ما هو العنصر الأساسي في الزخرفة الإسلامية؟',
      options: [
        'الأشكال العشوائية',
        'الأنماط الهندسية المتكررة',
        'صور الكائنات الحية',
        'الخطوط المستقيمة فقط'
      ],
      correctAnswer: 1,
      explanation: 'تتميز الزخرفة الإسلامية باستخدام الأنماط الهندسية المتكررة والمتناسقة',
      image: '/assets/game-levels/level_mishkat_light_1777143518997.png'
    },
    {
      id: 'q3',
      text: 'ما هو أشهر أنواع الخط العربي المستخدم في الكتابات النبطية؟',
      options: [
        'الخط الكوفي',
        'خط النسخ',
        'الخط النبطي',
        'خط الرقعة'
      ],
      correctAnswer: 2,
      explanation: 'الخط النبطي هو الأساس الذي تطور منه الخط العربي الحديث',
      image: '/assets/game-levels/level_okaz_market_1777143532598.png'
    }
  ];

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);

    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowExplanation(false);
      } else {
        handleQuizComplete();
      }
    }, 2000);
  };

  const handleQuizComplete = () => {
    setShowConfetti(true);
    const finalScore = Math.round((score / questions.length) * 100);
    onComplete(finalScore);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  const currentQ = questions[currentQuestion];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      {showConfetti && <Confetti />}

      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Flag className="w-5 h-5 text-primary-500" />
            <span className="font-bold">سؤال {currentQuestion + 1} من {questions.length}</span>
          </div>
          <div className="flex items-center gap-2 bg-primary-50 px-4 py-2 rounded-lg">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-bold">{score} نقطة</span>
          </div>
        </div>
      </div>

      <div className="mb-8">
        {currentQ.image && (
          <img
            src={currentQ.image}
            alt="Question"
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
        )}
        <h3 className="text-xl font-bold mb-6 title-font">{currentQ.text}</h3>
        <div className="grid grid-cols-2 gap-4">
          {currentQ.options.map((option, index) => (
            <motion.button
              key={index}
              className={`p-4 rounded-lg text-right transition-colors ${
                selectedAnswer === null
                  ? 'hover:bg-primary-50'
                  : selectedAnswer === index
                  ? index === currentQ.correctAnswer
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                  : index === currentQ.correctAnswer
                  ? 'bg-green-100 text-green-700'
                  : 'bg-gray-100'
              }`}
              onClick={() => selectedAnswer === null && handleAnswerSelect(index)}
              whileHover={{ scale: selectedAnswer === null ? 1.02 : 1 }}
              whileTap={{ scale: selectedAnswer === null ? 0.98 : 1 }}
            >
              <span className="body-font">{option}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {showExplanation && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-primary-50 rounded-lg p-4"
        >
          <div className="flex items-center gap-2 mb-2">
            <Book className="w-5 h-5 text-primary-500" />
            <span className="font-semibold title-font">شرح الإجابة</span>
          </div>
          <p className="text-gray-700 body-font">{currentQ.explanation}</p>
        </motion.div>
      )}
    </div>
  );
};

export default ArtQuiz;