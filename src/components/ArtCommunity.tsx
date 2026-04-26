import React from 'react';
import { motion } from 'framer-motion';
import { Users, MessageCircle, Heart, Share, Award } from 'lucide-react';

interface CommunityPost {
  id: string;
  user: {
    name: string;
    avatar: string;
    level: number;
  };
  content: {
    text: string;
    image?: string;
  };
  stats: {
    likes: number;
    comments: number;
    shares: number;
  };
  tags: string[];
  createdAt: string;
}

interface ArtCommunityProps {
  posts: CommunityPost[];
  onLike: (postId: string) => void;
  onComment: (postId: string) => void;
  onShare: (postId: string) => void;
}

const ArtCommunity: React.FC<ArtCommunityProps> = ({
  posts,
  onLike,
  onComment,
  onShare,
}) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold title-font">مجتمع الفنانين</h3>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Users className="w-5 h-5" />
          <span>{posts.length} منشور</span>
        </div>
      </div>

      <div className="space-y-6">
        {posts.map((post) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-b border-gray-100 pb-6 last:border-0 last:pb-0"
          >
            <div className="flex items-center gap-3 mb-4">
              <img
                src={post.user.avatar}
                alt={post.user.name}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold title-font">{post.user.name}</h4>
                  <div className="flex items-center gap-1 bg-primary-50 px-2 py-1 rounded-full text-xs">
                    <Award className="w-3 h-3 text-primary-500" />
                    <span>المستوى {post.user.level}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-500 body-font">{post.createdAt}</p>
              </div>
            </div>

            <p className="text-gray-700 mb-4 body-font">{post.content.text}</p>

            {post.content.image && (
              <img
                src={post.content.image}
                alt="منشور فني"
                className="rounded-lg mb-4 w-full object-cover"
              />
            )}

            <div className="flex flex-wrap gap-2 mb-4">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
                >
                  #{tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => onLike(post.id)}
                className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
              >
                <Heart className="w-5 h-5" />
                <span>{post.stats.likes}</span>
              </button>
              <button
                onClick={() => onComment(post.id)}
                className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{post.stats.comments}</span>
              </button>
              <button
                onClick={() => onShare(post.id)}
                className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
              >
                <Share className="w-5 h-5" />
                <span>{post.stats.shares}</span>
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ArtCommunity;