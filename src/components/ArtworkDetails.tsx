import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Share, Download, Eye, Award, Star, Clock, User, Tag } from 'lucide-react';

interface ArtworkDetailsProps {
  artwork: {
    id: string;
    title: string;
    artist: string;
    image: string;
    description: string;
    technique: string;
    materials: string[];
    dimensions: string;
    dateCreated: string;
    level: number;
    likes: number;
    views: number;
    tags: string[];
  };
  onClose: () => void;
}

const ArtworkDetails: React.FC<ArtworkDetailsProps> = ({ artwork, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="grid grid-cols-2 gap-6">
          <div className="p-6">
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <div className="flex justify-between items-center mt-4">
              <div className="flex gap-4">
                <button className="btn-secondary">
                  <Heart className="w-5 h-5" />
                  <span>{artwork.likes}</span>
                </button>
                <button className="btn-secondary">
                  <Share className="w-5 h-5" />
                  <span>مشاركة</span>
                </button>
                <button className="btn-secondary">
                  <Download className="w-5 h-5" />
                  <span>تحميل</span>
                </button>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-gray-500" />
                <span>{artwork.views} مشاهدة</span>
              </div>
            </div>
          </div>

          <div className="p-6 border-r border-gray-200">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold mb-2 title-font">{artwork.title}</h2>
                <div className="flex items-center gap-2 mb-4">
                  <User className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600 body-font">{artwork.artist}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 bg-primary-50 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 text-primary-500" />
                <span className="font-semibold">المستوى {artwork.level}</span>
              </div>
            </div>

            <p className="text-gray-600 mb-6 body-font">{artwork.description}</p>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2 title-font">التقنية المستخدمة</h3>
                <div className="bg-gray-100 px-4 py-2 rounded-lg">
                  <span className="text-gray-700 body-font">{artwork.technique}</span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2 title-font">الخامات</h3>
                <div className="flex flex-wrap gap-2">
                  {artwork.materials.map((material, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm body-font"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2 title-font">معلومات إضافية</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <Clock className="w-5 h-5 text-gray-500" />
                    <div>
                      <span className="text-sm text-gray-500 block body-font">تاريخ الإنشاء</span>
                      <span className="font-medium body-font">{artwork.dateCreated}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 bg-gray-50 p-3 rounded-lg">
                    <Tag className="w-5 h-5 text-gray-500" />
                    <div>
                      <span className="text-sm text-gray-500 block body-font">الأبعاد</span>
                      <span className="font-medium body-font">{artwork.dimensions}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2 title-font">الوسوم</h3>
                <div className="flex flex-wrap gap-2">
                  {artwork.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-primary-50 text-primary-700 px-3 py-1 rounded-full text-sm body-font"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ArtworkDetails;