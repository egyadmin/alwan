import { useState, useEffect } from 'react';
import useArtStore from '../store/artStore';

export const useArtAssessment = () => {
  const { skills, completedChallenges, artworks } = useArtStore();
  const [assessments, setAssessments] = useState([]);

  useEffect(() => {
    calculateAssessments();
  }, [skills, completedChallenges, artworks]);

  const calculateAssessments = () => {
    // Calculate skill levels and progress
    const newAssessments = [
      {
        category: 'المهارات التقنية',
        skills: [
          {
            name: 'الرسم',
            level: skills.drawing,
            progress: generateProgressData(skills.drawing),
          },
          {
            name: 'التصميم',
            level: skills.design,
            progress: generateProgressData(skills.design),
          },
        ],
      },
      {
        category: 'المعرفة التاريخية',
        skills: [
          {
            name: 'تاريخ الفن',
            level: skills.history,
            progress: generateProgressData(skills.history),
          },
          {
            name: 'الأساليب التقليدية',
            level: calculateTraditionalSkills(),
            progress: generateProgressData(calculateTraditionalSkills()),
          },
        ],
      },
    ];

    setAssessments(newAssessments);
  };

  const generateProgressData = (currentLevel: number) => {
    // Generate simulated progress data
    const weeks = 8;
    const data = [];
    let lastValue = Math.max(0, currentLevel - 20);
    
    for (let i = 0; i < weeks; i++) {
      const change = Math.random() * 10 - 3;
      lastValue = Math.min(100, Math.max(0, lastValue + change));
      data.push(Math.round(lastValue));
    }
    
    data[data.length - 1] = currentLevel;
    return data;
  };

  const calculateTraditionalSkills = () => {
    // Calculate traditional skills based on completed challenges and artworks
    const baseScore = completedChallenges.length * 10;
    const artworkBonus = artworks.length * 5;
    return Math.min(100, baseScore + artworkBonus);
  };

  return {
    assessments,
    calculateAssessments,
  };
};