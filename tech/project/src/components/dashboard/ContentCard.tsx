import React from 'react';
import { motion } from 'framer-motion';
import { Share2, Heart, Eye, MessageCircle, Edit, Trash2 } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Content } from '../../types';
import { format } from 'date-fns';

interface ContentCardProps {
  content: Content;
  onShare: (content: Content) => void;
  onEdit: (content: Content) => void;
  onDelete: (content: Content) => void;
}

export function ContentCard({ content, onShare, onEdit, onDelete }: ContentCardProps) {
  const getTypeColor = (type: string) => {
    const colors = {
      post: 'bg-blue-500',
      poster: 'bg-purple-500',
      greeting: 'bg-green-500',
      catalog: 'bg-orange-500',
    };
    return colors[type as keyof typeof colors] || 'bg-gray-500';
  };

  const getTypeIcon = (type: string) => {
    const icons = {
      post: '📝',
      poster: '🎨',
      greeting: '🎉',
      catalog: '📋',
    };
    return icons[type as keyof typeof icons] || '📄';
  };

  return (
    <Card className="overflow-hidden">
      {content.imageUrl && (
        <div className="h-32 overflow-hidden">
          <img 
            src={content.imageUrl} 
            alt={content.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}
      
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-lg">{getTypeIcon(content.type)}</span>
            <div>
              <h3 className="font-semibold text-gray-900 text-sm">{content.title}</h3>
              <p className="text-xs text-gray-500">{format(content.createdAt, 'MMM dd')}</p>
            </div>
          </div>
          <Badge variant="primary" size="sm">
            {content.type}
          </Badge>
        </div>

        <p className="text-sm text-gray-700 mb-3 line-clamp-3">{content.content}</p>

        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Eye size={12} />
              {content.engagement.views}
            </span>
            <span className="flex items-center gap-1">
              <Heart size={12} />
              {content.engagement.likes}
            </span>
            <span className="flex items-center gap-1">
              <Share2 size={12} />
              {content.engagement.shares}
            </span>
          </div>
          <Badge size="sm">{content.language}</Badge>
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onShare(content)}
            className="flex-1 bg-orange-500 text-white text-xs py-2 px-3 rounded-lg hover:bg-orange-600 transition-colors flex items-center justify-center gap-1"
          >
            <Share2 size={12} />
            Share
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(content)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Edit size={14} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(content)}
            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
          >
            <Trash2 size={14} />
          </motion.button>
        </div>
      </div>
    </Card>
  );
}