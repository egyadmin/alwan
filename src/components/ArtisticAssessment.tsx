import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Target, Star, Award, ChevronUp } from 'lucide-react';
import { Line } from 'react-chartjs-2';

interface SkillAssessment {
  category: string;
  skills: {
    name: string;
    level: number;
    progress: number[];
  }[];
}

interface ArtisticAssessmentProps {
  assessments: SkillAssessment[];
}

const ArtisticAssessment: React.FC<ArtisticAssessmentProps> = ({ assessments }) => {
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
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-xl font-bold mb-6 title-font">تقييم المهارات الفنية</h3>

      <div className="space-y-8">
        {assessments.map((assessment, index) => (
          <div key={index} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
            <h4 className="text-lg font-semibold mb-4 title-font">{assessment.category}</h4>
            
            <div className="space-y-6">
              {assessment.skills.map((skill, skillIndex) => (
                <div key={skillIndex}>
                  <div className="flex justify-between items-center mb-2">
                    <div className="flex items-center gap-2">
                      <Brain className="w-5 h-5 text-primary-500" />
                      <span className="font-medium body-font">{skill.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="font-semibold">{skill.level}%</span>
                      {skill.progress[skill.progress.length - 1] > skill.progress[skill.progress.length - 2] && (
                        <div className="flex items-center text-green-500 text-sm">
                          <ChevronUp className="w-4 h-4" />
                          <span>5%</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="h-32">
                    <Line
                      data={{
                        labels: Array.from({ length: skill.progress.length }, (_, i) => `أسبوع ${i + 1}`),
                        datasets: [
                          {
                            data: skill.progress,
                            borderColor: '#f38d1c',
                            backgroundColor: 'rgba(243, 141, 28, 0.1)',
                            fill: true,
                            tension: 0.4,
                          },
                        ],
                      }}
                      options={chartOptions}
                    />
                  </div>

                  <div className="mt-2 flex gap-2">
                    {skill.level >= 75 && (
                      <div className="flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                        <Award className="w-4 h-4" />
                        <span>متقدم</span>
                      </div>
                    )}
                    {skill.level >= 50 && skill.level < 75 && (
                      <div className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        <Target className="w-4 h-4" />
                        <span>متوسط</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ArtisticAssessment;