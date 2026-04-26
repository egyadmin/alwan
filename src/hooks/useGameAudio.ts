import { useState, useEffect } from 'react';
import { Howl, Howler } from 'howler';

// Sound effects with CDN fallback URLs that are known to work
const soundEffects = {
  success: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.5,
    html5: true,
  }),
  fail: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.5,
    html5: true,
  }),
  click: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.3,
    html5: true,
  }),
  complete: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.5,
    html5: true,
  }),
};

// Background music with working CDN URLs
const backgroundMusic = {
  art: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.2,
    loop: true,
    html5: true,
  }),
  memory: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.2,
    loop: true,
    html5: true,
  }),
  quiz: new Howl({
    src: ['https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3'],
    volume: 0.2,
    loop: true,
    html5: true,
  }),
};

export const playSound = (sound: keyof typeof soundEffects) => {
  try {
    soundEffects[sound].play();
  } catch (error) {
    console.warn('Failed to play sound:', error);
  }
};

export const playBackgroundMusic = (type: keyof typeof backgroundMusic) => {
  try {
    // Stop any currently playing background music
    Object.values(backgroundMusic).forEach(music => music.stop());
    backgroundMusic[type].play();
  } catch (error) {
    console.warn('Failed to play background music:', error);
  }
};

export const stopBackgroundMusic = () => {
  try {
    Object.values(backgroundMusic).forEach(music => music.stop());
  } catch (error) {
    console.warn('Failed to stop background music:', error);
  }
};

export const setVolume = (volume: number) => {
  try {
    Object.values(soundEffects).forEach(sound => sound.volume(volume));
    Object.values(backgroundMusic).forEach(music => music.volume(volume));
  } catch (error) {
    console.warn('Failed to set volume:', error);
  }
};

export const isSoundEnabled = () => {
  return !Howler.muted;
};

export const toggleSound = () => {
  Howler.muted = !Howler.muted;
  return !Howler.muted;
};

export const useGameAudio = (gameType: 'art' | 'memory' | 'quiz') => {
  const [isMuted, setIsMuted] = useState(!isSoundEnabled());
  const [volume, setVolumeState] = useState(0.5);

  useEffect(() => {
    // Start background music when component mounts
    if (!isMuted) {
      playBackgroundMusic(gameType);
    }

    // Cleanup when component unmounts
    return () => {
      stopBackgroundMusic();
    };
  }, [gameType]);

  const handleToggleMute = () => {
    const isEnabled = toggleSound();
    setIsMuted(!isEnabled);
  };

  const handleVolumeChange = (newVolume: number) => {
    setVolumeState(newVolume);
    setVolume(newVolume);
  };

  const playSoundEffect = (effect: 'success' | 'fail' | 'click' | 'complete') => {
    if (!isMuted) {
      playSound(effect);
    }
  };

  return {
    isMuted,
    volume,
    toggleMute: handleToggleMute,
    setVolume: handleVolumeChange,
    playSound: playSoundEffect,
  };
};