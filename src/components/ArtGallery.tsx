import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Share, Download, Eye, Award, Star, Users } from 'lucide-react';
import Masonry from 'react-masonry-css';

interface ArtworkProps {
  id: string;
  title: string;
  artist: string;
  image: string;
  likes: number;
  views: number;
  level: number;
  technique: string;
  description: string;
  tags: string[];
}

interface ArtGalleryProps {
  artworks: ArtworkProps[];
  onArtworkClick: (artwork: ArtworkProps) => void;
}

const ArtGallery: React.FC<ArtGalleryProps> = ({ artworks, onArtworkClick }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  const filters = [
    { id: 'all', name: 'الكل' },
    { id: 'featured', name: 'المميز' },
    { id: 'recent', name: 'الأحدث' },
    { id: 'popular', name: 'الأكثر شعبية' },
  ];

  const breakpointColumns = {
    default: 3,
    1100: 2,
    700: 1
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-4">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedFilter === filter.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 text-gray-600">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5" />
            <span>{artworks.length} عمل فني</span>
          </div>
        </div>
      </div>

      <Masonry
        breakpointCols={breakpointColumns}
        className="flex -ml-4 w-auto"
        columnClassName="pl-4 bg-clip-padding"
      >
        {artworks.map((artwork) => (
          <motion.div
            key={artwork.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.02 }}
            className="mb-4 relative rounded-lg overflow-hidden shadow-md bg-white"
            onMouseEnter={() => setHoveredId(artwork.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="relative">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-64 object-cover"
              />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredId === artwork.id ? 1 : 0 }}
                className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center"
              >
                <div className="text-center text-white p-4">
                  <h3 className="text-lg font-bold mb-2 title-font">{artwork.title}</h3>
                  <p className="text-sm mb-4 body-font">{artwork.artist}</p>
                  <div className="flex justify-center gap-4">
                    <button 
                      className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
                      onClick={() => onArtworkClick(artwork)}
                    >
                      <Eye className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors">
                      <Heart className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors">
                      <Share className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1 bg-primary-50 px-2 py-1 rounded-full text-xs">
                  <Star className="w-3 h-3 text-primary-500" />
                  <span>المستوى {artwork.level}</span>
                </div>
                {artwork.technique && (
                  <div className="bg-gray-100 px-2 py-1 rounded-full text-xs">
                    {artwork.technique}
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-600 mb-3 line-clamp-2 body-font">
                {artwork.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                {artwork.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4 text-red-500" />
                  <span>{artwork.likes}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="w-4 h-4 text-gray-500" />
                  <span>{artwork.views}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </Masonry>
    </div>
  );
};

export default ArtGallery;