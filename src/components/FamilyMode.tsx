import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, Heart, Image as ImageIcon, Plus, Share, Download, Trash, Edit2 } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import useGameStore from '../store/gameStore';

interface FamilyMember {
  id: string;
  name: string;
  relationship: string;
  avatar?: string;
}

interface SharedArtwork {
  id: string;
  title: string;
  artist: string;
  imageUrl: string;
  createdAt: string;
  likes: number;
  comments: string[];
}

const FamilyMode = () => {
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState<Partial<FamilyMember>>({
    name: '',
    relationship: 'parent',
  });
  const [error, setError] = useState('');

  const { familyMode, updateFamilyMode } = useGameStore();
  const { familyMembers = [], sharedGallery = [] } = familyMode || {};

  const { getRootProps, getInputProps } = useDropzone({
    accept: { 'image/*': [] },
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const artwork = {
            id: Date.now().toString(),
            title: 'رسمة جديدة',
            artist: 'أنا',
            imageUrl: reader.result as string,
            createdAt: new Date().toISOString(),
            likes: 0,
            comments: [],
          };
          updateFamilyMode({
            familyMembers: familyMode?.familyMembers || [],
            sharedGallery: [...(familyMode?.sharedGallery || []), artwork],
          });
        };
        reader.readAsDataURL(file);
      }
    },
  });

  const handleAddMember = () => {
    if (!newMember.name?.trim()) {
      setError('الرجاء إدخال اسم الفرد');
      return;
    }

    const member: FamilyMember = {
      id: Date.now().toString(),
      name: newMember.name,
      relationship: newMember.relationship || 'parent',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
    };

    updateFamilyMode({
      familyMembers: [...(familyMode?.familyMembers || []), member],
      sharedGallery: familyMode?.sharedGallery || [],
    });

    setNewMember({ name: '', relationship: 'parent' });
    setShowAddMember(false);
    setError('');
  };

  const handleDeleteMember = (memberId: string) => {
    updateFamilyMode({
      ...familyMode,
      familyMembers: familyMode?.familyMembers?.filter(m => m.id !== memberId) || [],
    });
  };

  const handleLikeArtwork = (artworkId: string) => {
    updateFamilyMode({
      ...familyMode,
      sharedGallery: familyMode?.sharedGallery?.map(artwork =>
        artwork.id === artworkId
          ? { ...artwork, likes: artwork.likes + 1 }
          : artwork
      ) || [],
    });
  };

  const handleDeleteArtwork = (artworkId: string) => {
    updateFamilyMode({
      ...familyMode,
      sharedGallery: familyMode?.sharedGallery?.filter(a => a.id !== artworkId) || [],
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-primary-900 title-font">المعرض العائلي</h2>
          <p className="text-gray-600 mt-1 body-font">شارك إبداعاتك مع العائلة</p>
        </div>
        <button 
          className="btn-primary"
          onClick={() => setShowAddMember(true)}
        >
          <Plus className="w-5 h-5" />
          <span>إضافة فرد جديد</span>
        </button>
      </div>

      {/* Family Members */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 title-font">أفراد العائلة</h3>
        <div className="flex gap-4 overflow-x-auto pb-4">
          {familyMembers.map((member) => (
            <motion.div
              key={member.id}
              whileHover={{ scale: 1.05 }}
              className="flex-shrink-0 text-center relative"
            >
              <button
                className="absolute -top-2 -right-2 p-1 bg-red-100 text-red-500 rounded-full hover:bg-red-200"
                onClick={() => handleDeleteMember(member.id)}
              >
                <Trash className="w-4 h-4" />
              </button>
              <div className="w-20 h-20 rounded-full overflow-hidden mb-2 mx-auto">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="block text-sm font-medium title-font">{member.name}</span>
              <span className="block text-xs text-gray-500 body-font">
                {member.relationship === 'parent' && 'والد/والدة'}
                {member.relationship === 'sibling' && 'أخ/أخت'}
                {member.relationship === 'grandparent' && 'جد/جدة'}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Shared Gallery */}
      <div>
        <h3 className="text-lg font-semibold mb-4 title-font">معرض العائلة</h3>
        
        {/* Upload Area */}
        <div
          {...getRootProps()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-8 cursor-pointer hover:border-primary-500 transition-colors"
        >
          <input {...getInputProps()} />
          <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-gray-600 body-font">اسحب وأفلت الصور هنا أو انقر للاختيار</p>
        </div>

        {/* Artworks Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {sharedGallery.map((artwork) => (
            <motion.div
              key={artwork.id}
              whileHover={{ scale: 1.02 }}
              className="bg-gray-50 rounded-lg overflow-hidden"
            >
              <img
                src={artwork.imageUrl}
                alt={artwork.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold mb-1 title-font">{artwork.title}</h4>
                <p className="text-sm text-gray-600 mb-3 body-font">بواسطة: {artwork.artist}</p>
                
                <div className="flex items-center justify-between">
                  <button
                    className="flex items-center gap-1 text-red-500 hover:text-red-600"
                    onClick={() => handleLikeArtwork(artwork.id)}
                  >
                    <Heart className="w-5 h-5" />
                    <span>{artwork.likes}</span>
                  </button>
                  <div className="flex items-center gap-2">
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Share className="w-4 h-4" />
                    </button>
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      className="p-1 hover:bg-gray-200 rounded text-red-500"
                      onClick={() => handleDeleteArtwork(artwork.id)}
                    >
                      <Trash className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {artwork.comments.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    {artwork.comments.map((comment, index) => (
                      <p key={index} className="text-sm text-gray-600 mb-1 body-font">
                        {comment}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
          >
            <h3 className="text-xl font-bold mb-4 title-font">إضافة فرد جديد</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1 body-font">الاسم</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newMember.name}
                  onChange={(e) => {
                    setNewMember({ ...newMember, name: e.target.value });
                    setError('');
                  }}
                  placeholder="أدخل اسم الفرد"
                />
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium mb-1 body-font">صلة القرابة</label>
                <select
                  className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                  value={newMember.relationship}
                  onChange={(e) => setNewMember({ ...newMember, relationship: e.target.value })}
                >
                  <option value="parent">والد/والدة</option>
                  <option value="sibling">أخ/أخت</option>
                  <option value="grandparent">جد/جدة</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button
                className="btn-secondary"
                onClick={() => {
                  setShowAddMember(false);
                  setNewMember({ name: '', relationship: 'parent' });
                  setError('');
                }}
              >
                إلغاء
              </button>
              <button
                className="btn-primary"
                onClick={handleAddMember}
              >
                إضافة
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default FamilyMode;