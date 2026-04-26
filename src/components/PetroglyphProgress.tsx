import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trophy, Target, Award } from 'lucide-react';
import { Line } from 'react-chartjs-2';

interface PetroglyphProgressProps {
  level: number;
  totalScore: number;
  progress: {
    [key: string]: number;
  };
  achievements: {
    [key: string]: boolean;
  };
}

const PetroglyphProgress: React.FC<PetroglyphProgressProps> = ({
  level,
  totalScore,
  progress,
  achievements,
}) => {
  const chartData = {
    labels: Object.keys(progress).map(key => `المستوى ${key}`),
    datasets: [
      {
        label: 'التقدم',
        data: Object.values(progress),
        fill: true,
        borderColor: '#f38d1c',
        backgroundColor: 'rgba(243, 141, 28, 0.1)',
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
      },
    },
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-primary-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-5 h-5 text-primary-500" />
            <span className="font-semibold title-font">المستوى الحالي</span>
          </div>
          <p className="text-2xl font-bold text-primary-600">{level}</p>
        </div>
        <div className="bg-primary-50 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className="w-5 h-5 text-primary-500" />
            <span className="font-semibold title-font">مجموع النقاط</span>
          </div>
          <p className="text-2xl font-bold text-primary-600">{totalScore}</p>
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-4 title-font">تقدم المستويات</h3>
        <div className="h-48">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4 title-font">الإنجازات</h3>
        <div className="grid grid-cols-2 gap-4">
          {Object.entries(achievements).map(([id, achieved], index) => (
            <motion.div
              key={id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-3 rounded-lg ${
                achieved ? 'bg-primary-100' : 'bg-gray-100'
              }`}
            >
              <div className="flex items-center gap-2">
                {achieved ? (
                  <Award className="w-5 h-5 text-primary-500" />
                ) : (
                  <Target className="w-5 h-5 text-gray-400" />
                )}
                <span className={`text-sm ${
                  achieved ? 'text-primary-700' : 'text-gray-500'
                } body-font`}>
                  {id}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PetroglyphProgress;