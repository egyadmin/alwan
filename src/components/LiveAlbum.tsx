import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Plus, Music, Trash, Edit2, Save, X, Check, Upload, Image as ImageIcon } from 'lucide-react';
import { Player } from '@lottiefiles/react-lottie-player';
import { useDropzone } from 'react-dropzone';
import Confetti from 'react-confetti';

interface AnimatedArtwork {
  id: string;
  title: string;
  imageUrl: string;
  animation: {
    type: 'bounce' | 'rotate' | 'float' | 'dance';
    duration: number;
    customAnimation?: any;
  };
  sound?: {
    url: string;
    volume: number;
  };
}

const LiveAlbum = () => {
  const [artworks, setArtworks] = useState<AnimatedArtwork[]>([
    {
      id: '1',
      title: 'الظبي الراقص',
      imageUrl: '/assets/game-levels/level_okaz_market_1777143532598.png',
      animation: {
        type: 'dance',
        duration: 4,
        customAnimation: {
          y: [0, -10, 0, 10, 0],
          x: [0, 5, 0, -5, 0],
          rotate: [0, 5, 0, -5, 0],
          scale: [1, 1.05, 1, 1.05, 1],
          transition: {
            duration: 4,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "mirror"
          }
        }
      },
      sound: {
        url: 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
        volume: 0.5,
      },
    },
    {
      id: '2',
      title: 'الجمل المتمايل',
      imageUrl: '/assets/game-levels/level_riyadh_gallery_1777143547764.png',
      animation: {
        type: 'float',
        duration: 3,
      },
      sound: {
        url: 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
        volume: 0.3,
      },
    },
  ]);

  const [selectedArtwork, setSelectedArtwork] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [newArtwork, setNewArtwork] = useState<Partial<AnimatedArtwork>>({
    title: '',
    animation: {
      type: 'dance',
      duration: 4,
    },
    sound: {
      url: 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
      volume: 0.5,
    }
  });
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const audioRefs = useRef<{[key: string]: HTMLAudioElement}>({});

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setUploadedImage(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
    },
  });

  const animationVariants = {
    bounce: {
      y: [0, -20, 0],
      transition: { repeat: Infinity, duration: 2, ease: "easeInOut" },
    },
    rotate: {
      rotate: [0, 360],
      transition: { repeat: Infinity, duration: 3, ease: "linear" },
    },
    float: {
      y: [0, -10, 0],
      x: [0, 5, 0],
      transition: { repeat: Infinity, duration: 4, ease: "easeInOut" },
    },
    dance: {
      y: [0, -10, 0, 10, 0],
      x: [0, 5, 0, -5, 0],
      rotate: [0, 5, 0, -5, 0],
      scale: [1, 1.05, 1, 1.05, 1],
      transition: {
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity,
        repeatType: "mirror"
      }
    }
  };

  useEffect(() => {
    // Initialize audio elements
    artworks.forEach(artwork => {
      if (artwork.sound?.url && !audioRefs.current[artwork.id]) {
        const audio = new Audio(artwork.sound.url);
        audio.loop = true;
        audio.volume = artwork.sound.volume;
        audioRefs.current[artwork.id] = audio;
      }
    });

    // Cleanup function
    return () => {
      Object.values(audioRefs.current).forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
      });
    };
  }, [artworks]);

  useEffect(() => {
    // Update audio state based on isPlaying and isMuted
    Object.entries(audioRefs.current).forEach(([id, audio]) => {
      audio.muted = isMuted;
      
      if (isPlaying) {
        audio.play().catch(err => console.log('Audio play error:', err));
      } else {
        audio.pause();
      }
    });
  }, [isPlaying, isMuted]);

  const handlePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVolumeToggle = () => {
    setIsMuted(!isMuted);
  };

  const handleAnimationChange = (artworkId: string, type: 'bounce' | 'rotate' | 'float' | 'dance') => {
    setArtworks(prev => prev.map(art => 
      art.id === artworkId
        ? {
            ...art,
            animation: {
              type,
              duration: type === 'dance' ? 4 : type === 'rotate' ? 3 : 2,
              customAnimation: type === 'dance' ? animationVariants.dance : undefined
            }
          }
        : art
    ));
  };

  const handleAddArtwork = () => {
    if (!newArtwork.title || !uploadedImage) return;

    const newArt: AnimatedArtwork = {
      id: Date.now().toString(),
      title: newArtwork.title,
      imageUrl: uploadedImage,
      animation: {
        type: newArtwork.animation?.type || 'dance',
        duration: newArtwork.animation?.duration || 4,
        customAnimation: newArtwork.animation?.type === 'dance' ? animationVariants.dance : undefined
      },
      sound: {
        url: newArtwork.sound?.url || 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
        volume: newArtwork.sound?.volume || 0.5,
      }
    };

    setArtworks([...artworks, newArt]);
    setShowAddModal(false);
    setNewArtwork({
      title: '',
      animation: {
        type: 'dance',
        duration: 4,
      },
      sound: {
        url: 'https://cdn.freesound.org/previews/320/320181_5260872-lq.mp3',
        volume: 0.5,
      }
    });
    setUploadedImage(null);
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 2000);

    // Create audio element for new artwork
    const audio = new Audio(newArt.sound.url);
    audio.loop = true;
    audio.volume = newArt.sound.volume;
    audio.muted = isMuted;
    audioRefs.current[newArt.id] = audio;

    if (isPlaying) {
      audio.play().catch(err => console.log('Audio play error:', err));
    }
  };

  const handleDeleteArtwork = (id: string) => {
    // Stop and remove audio
    if (audioRefs.current[id]) {
      audioRefs.current[id].pause();
      delete audioRefs.current[id];
    }
    
    setArtworks(artworks.filter(art => art.id !== id));
    if (selectedArtwork === id) {
      setSelectedArtwork(null);
    }
  };

  const handleVolumeChange = (artworkId: string, volume: number) => {
    setArtworks(prev => prev.map(art => 
      art.id === artworkId
        ? {
            ...art,
            sound: {
              ...art.sound!,
              volume
            }
          }
        : art
    ));

    if (audioRefs.current[artworkId]) {
      audioRefs.current[artworkId].volume = volume;
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      {showConfetti && <Confetti />}
      
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary-900 title-font">الألبوم الحي</h2>
          <p className="text-gray-600 mt-1 body-font">شاهد رسوماتك تتحرك وتنبض بالحياة</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-secondary" onClick={handleVolumeToggle}>
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          <button className="btn-secondary" onClick={handlePlay}>
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button className="btn-primary" onClick={() => setShowAddModal(true)}>
            <Plus className="w-5 h-5" />
            <span>إضافة رسمة</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {artworks.map((artwork) => (
          <motion.div
            key={artwork.id}
            className={`bg-gray-50 rounded-xl p-4 ${
              selectedArtwork === artwork.id ? 'ring-2 ring-primary-500' : ''
            }`}
            onClick={() => setSelectedArtwork(artwork.id)}
            whileHover={{ scale: 1.02 }}
          >
            <motion.div
              className="relative aspect-square mb-4 overflow-hidden rounded-xl"
              animate={isPlaying ? (artwork.animation.customAnimation || animationVariants[artwork.animation.type]) : {}}
            >
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-full object-contain"
                style={{ transformOrigin: 'center center' }}
              />
              
              {isPlaying && (
                <motion.div
                  className="absolute top-2 right-2 bg-primary-500 text-white p-1 rounded-full"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Music className="w-4 h-4" />
                </motion.div>
              )}
            </motion.div>

            <div className="flex justify-between items-center">
              <h3 className="font-semibold title-font">{artwork.title}</h3>
              <div className="flex gap-2">
                <button 
                  className="p-1 hover:bg-gray-200 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Edit functionality would go here
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  className="p-1 hover:bg-gray-200 rounded-full text-red-500"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteArtwork(artwork.id);
                  }}
                >
                  <Trash className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-2 body-font">نوع الحركة</label>
              <select
                className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                value={artwork.animation.type}
                onChange={(e) => handleAnimationChange(artwork.id, e.target.value as any)}
              >
                <option value="dance">رقص</option>
                <option value="bounce">قفز</option>
                <option value="rotate">دوران</option>
                <option value="float">طفو</option>
              </select>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-2 body-font">مستوى الصوت</label>
              <div className="flex items-center gap-2">
                <VolumeX className="w-4 h-4 text-gray-500" />
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={artwork.sound?.volume || 0.5}
                  onChange={(e) => handleVolumeChange(artwork.id, parseFloat(e.target.value))}
                  className="w-full accent-primary-500"
                />
                <Volume2 className="w-4 h-4 text-gray-500" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Add Artwork Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 max-w-md w-full mx-4"
          >
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold title-font">إضافة رسمة جديدة</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 body-font">عنوان الرسمة</label>
                <input
                  type="text"
                  value={newArtwork.title}
                  onChange={(e) => setNewArtwork({ ...newArtwork, title: e.target.value })}
                  placeholder="أدخل عنوان الرسمة"
                  className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 body-font">الصورة</label>
                <div
                  {...getRootProps()}
                  className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:border-primary-500 transition-colors"
                >
                  <input {...getInputProps()} />
                  {!uploadedImage ? (
                    <>
                      <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-gray-600 body-font">اسحب وأفلت صورة هنا أو انقر للاختيار</p>
                    </>
                  ) : (
                    <div className="relative">
                      <img
                        src={uploadedImage}
                        alt="Preview"
                        className="w-full h-40 object-contain rounded-lg"
                      />
                      <button
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"
                        onClick={(e) => {
                          e.stopPropagation();
                          setUploadedImage(null);
                        }}
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 body-font">نوع الحركة</label>
                <select
                  className="w-full px-3 py-2 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  value={newArtwork.animation?.type}
                  onChange={(e) => setNewArtwork({
                    ...newArtwork,
                    animation: {
                      ...newArtwork.animation!,
                      type: e.target.value as any
                    }
                  })}
                >
                  <option value="dance">رقص</option>
                  <option value="bounce">قفز</option>
                  <option value="rotate">دوران</option>
                  <option value="float">طفو</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1 body-font">مستوى الصوت</label>
                <div className="flex items-center gap-2">
                  <VolumeX className="w-4 h-4 text-gray-500" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={newArtwork.sound?.volume || 0.5}
                    onChange={(e) => setNewArtwork({
                      ...newArtwork,
                      sound: {
                        ...newArtwork.sound!,
                        volume: parseFloat(e.target.value)
                      }
                    })}
                    className="w-full accent-primary-500"
                  />
                  <Volume2 className="w-4 h-4 text-gray-500" />
                </div>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-6">
              <button
                className="btn-secondary"
                onClick={() => setShowAddModal(false)}
              >
                إلغاء
              </button>
              <button
                className="btn-primary"
                onClick={handleAddArtwork}
                disabled={!newArtwork.title || !uploadedImage}
              >
                <Plus className="w-5 h-5" />
                <span>إضافة</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* Hidden Audio Elements */}
      {artworks.map(artwork => (
        <audio
          key={artwork.id}
          src={artwork.sound?.url}
          loop
          muted={isMuted}
          ref={(el) => {
            if (el) audioRefs.current[artwork.id] = el;
          }}
        />
      ))}
    </div>
  );
};

export default LiveAlbum;