import React from 'react';
import { motion } from 'framer-motion';
import { PlusCircle, TrendingUp, Users, Star, Calendar } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { StatsCard } from './StatsCard';
import { FestivalCard } from './FestivalCard';
import { ContentCard } from './ContentCard';
import { Button } from '../ui/Button';
import { t } from '../../utils/languages';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { user, content, festivals, currentLanguage, addXP } = useApp();

  if (!user) return null;

  const upcomingFestivals = festivals
    .filter(f => f.date > new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 3);

  const recentContent = content.slice(0, 4);
  
  const totalEngagement = content.reduce((sum, c) => sum + c.engagement.views + c.engagement.likes + c.engagement.shares, 0);

  const handleCreateContent = (festival?: any) => {
    onNavigate('create');
  };

  const handleShare = (content: any) => {
    if (navigator.share) {
      navigator.share({
        title: content.title,
        text: content.content,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(content.content);
      addXP(5);
      alert('Content copied to clipboard!');
    }
  };

  const handleEdit = (content: any) => {
    // Navigate to edit screen
    onNavigate('create');
  };

  const handleDelete = (content: any) => {
    if (confirm('Are you sure you want to delete this content?')) {
      // Handle deletion
      alert('Content deleted successfully!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 space-y-6 pb-20"
    >
      {/* Welcome Section */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold mb-1">Welcome back, {user.name}!</h2>
            <p className="opacity-90">Ready to create amazing content today?</p>
          </div>
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="text-4xl"
          >
            🎨
          </motion.div>
        </div>
        
        <Button
          onClick={() => handleCreateContent()}
          variant="secondary"
          className="mt-4"
        >
          <PlusCircle size={18} className="mr-2" />
          {t('createContent', currentLanguage)}
        </Button>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-4"
      >
        <StatsCard
          title="Content Created"
          value={content.length}
          icon={Star}
          color="bg-purple-500"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Total Engagement"
          value={totalEngagement}
          icon={TrendingUp}
          color="bg-emerald-500"
          trend={{ value: 8, isPositive: true }}
        />
      </motion.div>

      {/* Upcoming Festivals */}
      {upcomingFestivals.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Calendar size={20} className="text-orange-600" />
              {t('upcoming', currentLanguage)} Festivals
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-3">
            {upcomingFestivals.map((festival) => (
              <FestivalCard
                key={festival.id}
                festival={festival}
                onCreateContent={handleCreateContent}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Recent Content */}
      {recentContent.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {t('recent', currentLanguage)} Content
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate('content')}
            >
              View All
            </Button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {recentContent.map((item) => (
              <ContentCard
                key={item.id}
                content={item}
                onShare={handleShare}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </motion.div>
      )}

      {/* Badges Section */}
      {user.badges.length > 0 && (
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Star size={20} className="text-purple-600" />
            Your Badges
          </h3>
          <div className="flex flex-wrap gap-3">
            {user.badges.map((badge) => (
              <motion.div
                key={badge.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-xl p-3 shadow-sm border border-purple-100 text-center"
              >
                <div className="text-2xl mb-1">{badge.icon}</div>
                <div className="text-xs font-medium text-gray-800">{badge.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}