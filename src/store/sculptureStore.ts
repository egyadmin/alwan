import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import * as THREE from 'three';

interface Skills {
  sculpting: number;
  design: number;
  detail: number;
  creativity: number;
  composition: number;
}

interface SculptureState {
  // Tool settings
  selectedTool: string;
  toolSize: number;
  toolStrength: number;
  toolColor: string;
  
  // Sculpture data
  vertices: Float32Array;
  history: Float32Array[];
  historyIndex: number;
  
  // Progress
  level: number;
  experience: number;
  completedChallenges: string[];
  unlockedTools: string[];
  skills: Skills;
  
  // UI state
  canUndo: boolean;
  canRedo: boolean;
  
  // Methods
  setTool: (tool: string) => void;
  setToolSize: (size: number) => void;
  setToolStrength: (strength: number) => void;
  setToolColor: (color: string) => void;
  updateVertices: (vertices: Float32Array) => void;
  addToHistory: (vertices: Float32Array) => void;
  undo: () => void;
  redo: () => void;
  completeChallenge: (challengeId: string) => void;
  addExperience: (amount: number) => void;
  unlockTool: (toolId: string) => void;
  updateSkill: (skillId: keyof Skills, amount: number) => void;
}

const useSculptureStore = create<SculptureState>()(
  persist(
    (set, get) => ({
      // Initial state
      selectedTool: 'chisel',
      toolSize: 0.2,
      toolStrength: 0.1,
      toolColor: '#8B4513',
      vertices: new Float32Array(),
      history: [],
      historyIndex: -1,
      level: 1,
      experience: 0,
      completedChallenges: [],
      unlockedTools: ['chisel', 'hammer', 'brush', 'eraser'],
      skills: {
        sculpting: 0,
        design: 0,
        detail: 0,
        creativity: 0,
        composition: 0,
      },
      canUndo: false,
      canRedo: false,

      // Methods
      setTool: (tool) => set({ selectedTool: tool }),
      setToolSize: (size) => set({ toolSize: size }),
      setToolStrength: (strength) => set({ toolStrength: strength }),
      setToolColor: (color) => set({ toolColor: color }),
      
      updateVertices: (vertices) => set({ vertices }),
      
      addToHistory: (vertices) => set((state) => {
        const newHistory = state.history.slice(0, state.historyIndex + 1);
        const newHistoryIndex = state.historyIndex + 1;
        return {
          history: [...newHistory, vertices],
          historyIndex: newHistoryIndex,
          vertices,
          canUndo: newHistoryIndex > 0,
          canRedo: false
        };
      }),
      
      undo: () => {
        const { history, historyIndex } = get();
        if (historyIndex > 0) {
          const newIndex = historyIndex - 1;
          set({
            historyIndex: newIndex,
            vertices: history[newIndex],
            canUndo: newIndex > 0,
            canRedo: true
          });
        }
      },
      
      redo: () => {
        const { history, historyIndex } = get();
        if (historyIndex < history.length - 1) {
          const newIndex = historyIndex + 1;
          set({
            historyIndex: newIndex,
            vertices: history[newIndex],
            canUndo: true,
            canRedo: newIndex < history.length - 1
          });
        }
      },
      
      completeChallenge: (challengeId) => set((state) => ({
        completedChallenges: [...state.completedChallenges, challengeId],
        experience: state.experience + 100,
        level: Math.floor((state.experience + 100) / 1000) + 1,
      })),
      
      addExperience: (amount) => set((state) => {
        const newExperience = state.experience + amount;
        return {
          experience: newExperience,
          level: Math.floor(newExperience / 1000) + 1,
        };
      }),
      
      unlockTool: (toolId) => set((state) => ({
        unlockedTools: [...state.unlockedTools, toolId],
      })),

      updateSkill: (skillId, amount) => set((state) => ({
        skills: {
          ...state.skills,
          [skillId]: Math.min(100, Math.max(0, state.skills[skillId] + amount)),
        },
      })),
    }),
    {
      name: 'sculpture-progress',
    }
  )
);

export default useSculptureStore;