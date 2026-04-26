import { useState, useEffect } from 'react';
import useArtStore from '../store/artStore';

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

export const useArtCommunity = () => {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const { artworks, level } = useArtStore();

  useEffect(() => {
    // Generate community posts based on user's artworks
    const communityPosts = artworks.map((artwork) => ({
      id: artwork.id,
      user: {
        name: 'فنان مبدع',
        avatar: '/assets/characters/char_lammah_1777143562848.png',
        level,
      },
      content: {
        text: `شاركت عملي الفني الجديد "${artwork.title}"`,
        image: artwork.imageUrl,
      },
      stats: {
        likes: Math.floor(Math.random() * 50),
        comments: Math.floor(Math.random() * 20),
        shares: Math.floor(Math.random() * 10),
      },
      tags: ['فن_سعودي', 'إبداع', artwork.period],
      createdAt: new Date(artwork.createdAt).toLocaleDateString('ar-SA'),
    }));

    setPosts(communityPosts);
  }, [artworks, level]);

  const handleLike = (postId: string) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              stats: {
                ...post.stats,
                likes: post.stats.likes + 1,
              },
            }
          : post
      )
    );
  };

  const handleComment = (postId: string) => {
    // Implement comment functionality
  };

  const handleShare = (postId: string) => {
    setPosts((currentPosts) =>
      currentPosts.map((post) =>
        post.id === postId
          ? {
              ...post,
              stats: {
                ...post.stats,
                shares: post.stats.shares + 1,
              },
            }
          : post
      )
    );
  };

  return {
    posts,
    handleLike,
    handleComment,
    handleShare,
  };
};