export interface Level {
  id: string;
  name: string;
  description: string;
  image: string;
  unlocked: boolean;
  completed: boolean;
  stars: number;
  challenges: {
    id: string;
    name: string;
    type: 'art' | 'quiz' | 'memory' | 'calligraphy';
    points: number;
    completed: boolean;
  }[];
  rewards: {
    id: string;
    name: string;
    type: 'achievement' | 'item' | 'character';
    iconType: string;
  }[];
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'art' | 'quiz' | 'memory' | 'calligraphy';
  difficulty: 'easy' | 'medium' | 'hard';
  points: number;
  timeLimit: number;
  objectives: string[];
  requirements: string[];
  tips: string[];
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  type: 'art' | 'quiz' | 'memory' | 'calligraphy';
  points: number;
  timeLimit: number;
}

export interface GameState {
  currentLevel: number;
  totalStars: number;
  levels: Level[];
  currentLocation: string;
  selectedCharacter: string | null;
  inventory: string[];
  achievements: {
    id: string;
    title: string;
    description: string;
    progress: number;
    completed: boolean;
  }[];
  dailyChallenge: {
    current: DailyChallenge | null;
    completed: boolean;
    streak: number;
    lastCompletedDate: string;
  };
  familyMode: {
    enabled: boolean;
    familyMembers: {
      id: string;
      name: string;
      relationship: string;
    }[];
    sharedGallery: {
      id: string;
      title: string;
      artist: string;
      imageUrl: string;
      createdAt: string;
    }[];
  };
}