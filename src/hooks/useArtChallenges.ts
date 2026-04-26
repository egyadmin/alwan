import { useState, useEffect } from 'react';
import useArtStore from '../store/artStore';

export const useArtChallenges = (periodId: string) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { completedChallenges, addPoints, completeChallenge, updateSkill } = useArtStore();

  const handleChallengeComplete = (challengeId: string, score: number) => {
    addPoints(score);
    completeChallenge(challengeId);
    
    // Update relevant skills based on the challenge
    updateSkill('drawing', 5);
    updateSkill('composition', 3);
    updateSkill('history', 2);
  };

  const checkPrerequisites = (challengeId: string): boolean => {
    // Add logic to check if user meets prerequisites for the challenge
    return true;
  };

  const getChallengeProgress = (challengeId: string) => {
    return completedChallenges.includes(challengeId) ? 100 : 0;
  };

  return {
    loading,
    error,
    handleChallengeComplete,
    checkPrerequisites,
    getChallengeProgress,
  };
};