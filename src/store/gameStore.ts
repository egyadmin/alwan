import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Level } from '../types/game';

interface Character {
  id: string;
  name: string;
  unlocked: boolean;
  description: string;
  image?: string;
}

interface Achievement {
  id: string;
  name: string;
  description: string;
  progress: number;
  completed: boolean;
}

interface FamilyMode {
  familyMembers: Array<{
    id: string;
    name: string;
    relationship: string;
    avatar?: string;
  }>;
  sharedGallery: Array<{
    id: string;
    title: string;
    artist: string;
    imageUrl: string;
    createdAt: string;
    likes: number;
    comments: string[];
  }>;
}

const initialLevels: Level[] = [
  {
    id: 'pattern-world',
    name: 'عالم الزخارف',
    description: 'اكتشف جمال الزخارف الإسلامية وتعلم تصميمها',
    image: '/assets/game-levels/level_pattern_world_1777143477027.png',
    unlocked: true,
    completed: false,
    stars: 0,
    challenges: [
      {
        id: 'pattern-matching',
        name: 'صياد الأنماط',
        type: 'memory',
        points: 100,
        completed: false,
      },
      {
        id: 'pattern-design',
        name: 'تصميم الزخارف',
        type: 'art',
        points: 100,
        completed: false,
      },
    ],
    rewards: [
      {
        id: 'pattern-master',
        name: 'مصمم الزخارف',
        type: 'achievement',
        iconType: 'award',
      },
      {
        id: 'design-tools',
        name: 'أدوات التصميم',
        type: 'item',
        iconType: 'tool',
      },
    ],
  },
  {
    id: 'diriyah-secrets',
    name: 'أسرار الدرعية التاريخية',
    description: 'اكتشف جمال العمارة الطينية واستعد ألوانها الأصلية',
    image: '/assets/game-levels/level_diriyah_secrets_1777143491149.png',
    unlocked: false,
    completed: false,
    stars: 0,
    challenges: [
      {
        id: 'restoration',
        name: 'تحدي الترميم',
        type: 'art',
        points: 150,
        completed: false,
      },
      {
        id: 'shadow-light',
        name: 'لعبة الظلال والضوء',
        type: 'memory',
        points: 100,
        completed: false,
      },
      {
        id: 'water-maze',
        name: 'متاهة قنوات المياه',
        type: 'memory',
        points: 120,
        completed: false,
      },
    ],
    rewards: [
      {
        id: 'reem-character',
        name: 'شخصية الظبي ريم',
        type: 'character',
        iconType: 'heart',
      },
      {
        id: 'restorer-badge',
        name: 'شارة المرمم الصغير',
        type: 'achievement',
        iconType: 'award',
      },
    ],
  },
  {
    id: 'rijal-almaa',
    name: 'ألوان قرية رجال ألمع',
    description: 'استكشف الألوان والنقوش التقليدية في القرية التراثية',
    image: '/assets/game-levels/level_rijal_almaa_1777143502709.png',
    unlocked: false,
    completed: false,
    stars: 0,
    challenges: [
      {
        id: 'color-harmony',
        name: 'تحدي الألوان المتناغمة',
        type: 'art',
        points: 150,
        completed: false,
      },
      {
        id: 'pattern-copy',
        name: 'نسخ النقوش',
        type: 'art',
        points: 120,
        completed: false,
      },
      {
        id: 'musical-colors',
        name: 'الألوان الموسيقية',
        type: 'memory',
        points: 100,
        completed: false,
      },
    ],
    rewards: [
      {
        id: 'zeena-character',
        name: 'شخصية زينة',
        type: 'character',
        iconType: 'heart',
      },
      {
        id: 'pattern-album',
        name: 'ألبوم النقوش التقليدية',
        type: 'item',
        iconType: 'book',
      },
    ],
  },
  {
    id: 'mishkat-light',
    name: 'نور مشكاة المدينة المنورة',
    description: 'اكتشف جمال الأنماط الهندسية والضوء في الفن الإسلامي',
    image: '/assets/game-levels/level_mishkat_light_1777143518997.png',
    unlocked: false,
    completed: false,
    stars: 0,
    challenges: [
      {
        id: 'geometric-patterns',
        name: 'تحدي الأنماط الهندسية',
        type: 'art',
        points: 150,
        completed: false,
      },
      {
        id: 'mishkat-puzzle',
        name: 'لغز المشكاة',
        type: 'memory',
        points: 120,
        completed: false,
      },
      {
        id: 'calligraphy-maze',
        name: 'متاهة الخط العربي',
        type: 'calligraphy',
        points: 130,
        completed: false,
      },
    ],
    rewards: [
      {
        id: 'noor-character',
        name: 'شخصية نور',
        type: 'character',
        iconType: 'heart',
      },
      {
        id: 'geometric-tools',
        name: 'مجموعة الأشكال الهندسية',
        type: 'item',
        iconType: 'tool',
      },
    ],
  },
  {
    id: 'okaz-market',
    name: 'سوق عكاظ الفني',
    description: 'شارك في مهرجان الفنون وتعلم الربط بين الشعر والرسم',
    image: '/assets/game-levels/level_okaz_market_1777143532598.png',
    unlocked: false,
    completed: false,
    stars: 0,
    challenges: [
      {
        id: 'poetry-art',
        name: 'القصيدة المصورة',
        type: 'art',
        points: 150,
        completed: false,
      },
      {
        id: 'story-connect',
        name: 'الخط والحكاية',
        type: 'memory',
        points: 120,
        completed: false,
      },
      {
        id: 'flag-design',
        name: 'تصميم العلم',
        type: 'art',
        points: 130,
        completed: false,
      },
    ],
    rewards: [
      {
        id: 'qaseed-character',
        name: 'شخصية قصيد',
        type: 'character',
        iconType: 'heart',
      },
      {
        id: 'story-book',
        name: 'كتاب القصص المصورة',
        type: 'item',
        iconType: 'book',
      },
    ],
  },
  {
    id: 'riyadh-gallery',
    name: 'معرض الرياض الكبير',
    description: 'المعرض النهائي لعرض كل إبداعاتك ومغامراتك',
    image: '/assets/game-levels/level_riyadh_gallery_1777143547764.png',
    unlocked: false,
    completed: false,
    stars: 0,
    challenges: [
      {
        id: 'gallery-organize',
        name: 'تنظيم المعرض',
        type: 'art',
        points: 200,
        completed: false,
      },
      {
        id: 'lost-paintings',
        name: 'البحث عن اللوحات المفقودة',
        type: 'memory',
        points: 150,
        completed: false,
      },
      {
        id: 'final-masterpiece',
        name: 'اللوحة الجماعية',
        type: 'art',
        points: 250,
        completed: false,
      },
    ],
    rewards: [
      {
        id: 'creative-artist-certificate',
        name: 'شهادة الفنان المبدع',
        type: 'achievement',
        iconType: 'award',
      },
      {
        id: 'creativity-crown',
        name: 'تاج النجوم',
        type: 'item',
        iconType: 'crown',
      },
      {
        id: 'saudi-creativity-medal',
        name: 'ميدالية بطل الإبداع السعودي',
        type: 'achievement',
        iconType: 'medal',
      },
    ],
  },
];

const initialCharacters: Character[] = [
  {
    id: 'lammah',
    name: 'لمّاح',
    description: 'الفنان المبدع الذي يقود المغامرة',
    unlocked: true,
    image: '/assets/characters/char_lammah_1777143562848.png',
  },
  {
    id: 'reem',
    name: 'ريم',
    description: 'الظبي الذكي الذي يعرف أسرار الدرعية',
    unlocked: false,
    image: '/assets/characters/char_reem_1777143575561.png',
  },
  {
    id: 'zeena',
    name: 'زينة',
    description: 'الفنانة الماهرة في النقوش والألوان',
    unlocked: false,
    image: '/assets/characters/char_zeena_1777143587965.png',
  },
  {
    id: 'noor',
    name: 'نور',
    description: 'خبير الأنماط الهندسية والضوء',
    unlocked: false,
    image: '/assets/characters/char_noor_1777143601336.png',
  },
  {
    id: 'qaseed',
    name: 'قصيد',
    description: 'الشاعر الصغير الذي يجمع بين الكلمة والصورة',
    unlocked: false,
    image: '/assets/characters/char_qaseed_1777143614120.png',
  },
];

const initialAchievements: Achievement[] = [
  {
    id: 'restorer-badge',
    name: 'المرمم الصغير',
    description: 'إتقان ترميم المباني التراثية',
    progress: 0,
    completed: false,
  },
  {
    id: 'pattern-master',
    name: 'سيد النقوش',
    description: 'إتقان رسم النقوش التقليدية',
    progress: 0,
    completed: false,
  },
  {
    id: 'light-wizard',
    name: 'ساحر الضوء',
    description: 'إتقان تشكيل الضوء والظل',
    progress: 0,
    completed: false,
  },
  {
    id: 'storyteller',
    name: 'الراوي الصغير',
    description: 'إتقان سرد القصص بالرسم',
    progress: 0,
    completed: false,
  },
  {
    id: 'creative-artist',
    name: 'الفنان المبدع',
    description: 'إكمال جميع المراحل بنجاح',
    progress: 0,
    completed: false,
  },
];

interface GameState {
  currentLevel: number;
  totalStars: number;
  levels: Level[];
  characters: Character[];
  achievements: Achievement[];
  currentLocation: string;
  familyMode: FamilyMode;
  dailyChallenge: {
    id: string;
    completed: boolean;
    streak: number;
  };
  
  // Actions
  selectLevel: (levelId: string) => void;
  completeChallenge: (levelId: string, challengeId: string) => void;
  updateLevelStars: (levelId: string, stars: number) => void;
  addStars: (amount: number) => void;
  unlockCharacter: (characterId: string) => void;
  updateAchievement: (achievementId: string, progress: number) => void;
  completeDailyChallenge: () => void;
  updateFamilyMode: (newState: FamilyMode) => void;
}

const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      currentLevel: 1,
      totalStars: 0,
      levels: initialLevels,
      characters: initialCharacters,
      achievements: initialAchievements,
      currentLocation: 'pattern-world',
      familyMode: {
        familyMembers: [],
        sharedGallery: [],
      },
      dailyChallenge: {
        id: '',
        completed: false,
        streak: 0,
      },
      
      selectLevel: (levelId) =>
        set(() => ({
          currentLocation: levelId,
        })),
        
      completeChallenge: (levelId, challengeId) =>
        set((state) => ({
          levels: state.levels.map((level) =>
            level.id === levelId
              ? {
                  ...level,
                  challenges: level.challenges.map((challenge) =>
                    challenge.id === challengeId
                      ? { ...challenge, completed: true }
                      : challenge
                  ),
                }
              : level
          ),
        })),
        
      updateLevelStars: (levelId, stars) =>
        set((state) => ({
          levels: state.levels.map((level) =>
            level.id === levelId
              ? { ...level, stars: Math.max(level.stars, stars) }
              : level
          ),
        })),

      addStars: (amount) =>
        set((state) => ({
          totalStars: state.totalStars + amount,
          currentLevel: Math.floor((state.totalStars + amount) / 100) + 1,
        })),

      unlockCharacter: (characterId) =>
        set((state) => ({
          characters: state.characters.map((char) =>
            char.id === characterId
              ? { ...char, unlocked: true }
              : char
          ),
        })),

      updateAchievement: (achievementId, progress) =>
        set((state) => ({
          achievements: state.achievements.map((achievement) =>
            achievement.id === achievementId
              ? {
                  ...achievement,
                  progress,
                  completed: progress >= 100,
                }
              : achievement
          ),
        })),

      completeDailyChallenge: () =>
        set((state) => ({
          dailyChallenge: {
            ...state.dailyChallenge,
            completed: true,
            streak: state.dailyChallenge.streak + 1,
          },
        })),

      updateFamilyMode: (newState) =>
        set((state) => ({
          familyMode: {
            ...state.familyMode,
            ...newState,
          },
        })),
    }),
    {
      name: 'young-artist-game',
    }
  )
);

export default useGameStore;