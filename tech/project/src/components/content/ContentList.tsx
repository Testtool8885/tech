import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SortDesc } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { ContentCard } from '../dashboard/ContentCard';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { t } from '../../utils/languages';

export function ContentList() {
  const { content, currentLanguage, addXP } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'date' | 'engagement'>('date');

  const contentTypes = [
    { id: 'all', label: 'All Content' },
    { id: 'post', label: 'Posts' },
    { id: 'poster', label: 'Posters' },
    { id: 'greeting', label: 'Greetings' },
    { id: 'catalog', label: 'Catalogs' },
  ];

  const languages = [
    { id: 'all', label: 'All Languages' },
    { id: 'en', label: 'English' },
    { id: 'hi', label: 'Hindi' },
    { id: 'hinglish', label: 'Hinglish' },
  ];

  const filteredContent = content.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || item.type === selectedType;
    const matchesLanguage = selectedLanguage === 'all' || item.language === selectedLanguage;
    
    return matchesSearch && matchesType && matchesLanguage;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return b.createdAt.getTime() - a.createdAt.getTime();
    } else {
      const aEngagement = a.engagement.views + a.engagement.likes + a.engagement.shares;
      const bEngagement = b.engagement.views + b.engagement.likes + b.engagement.shares;
      return bEngagement - aEngagement;
    }
  });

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
    alert('Edit functionality coming soon!');
  };

  const handleDelete = (content: any) => {
    if (confirm('Are you sure you want to delete this content?')) {
      alert('Delete functionality coming soon!');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 space-y-6 pb-20"
    >
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('myContent', currentLanguage)}</h1>
        <p className="text-gray-600">Manage your created content</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search your content..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
        />
      </div>

      {/* Filters */}
      <div className="space-y-4">
        {/* Content Type Filter */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Filter size={16} className="text-gray-600" />
            <span className="font-medium text-gray-700">Content Type</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {contentTypes.map((type) => (
              <Badge
                key={type.id}
                variant={selectedType === type.id ? 'primary' : 'secondary'}
                className="cursor-pointer"
                onClick={() => setSelectedType(type.id)}
              >
                {type.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Language Filter */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-medium text-gray-700">Language</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <Badge
                key={lang.id}
                variant={selectedLanguage === lang.id ? 'primary' : 'secondary'}
                className="cursor-pointer"
                onClick={() => setSelectedLanguage(lang.id)}
              >
                {lang.label}
              </Badge>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <SortDesc size={16} className="text-gray-600" />
            <span className="font-medium text-gray-700">Sort By</span>
          </div>
          <div className="flex gap-2">
            <Badge
              variant={sortBy === 'date' ? 'primary' : 'secondary'}
              className="cursor-pointer"
              onClick={() => setSortBy('date')}
            >
              Date Created
            </Badge>
            <Badge
              variant={sortBy === 'engagement' ? 'primary' : 'secondary'}
              className="cursor-pointer"
              onClick={() => setSortBy('engagement')}
            >
              Engagement
            </Badge>
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        <p className="text-sm text-gray-600 mb-4">
          Showing {filteredContent.length} of {content.length} content items
        </p>

        {filteredContent.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No content found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your filters or create new content</p>
            <Button onClick={() => {}}>
              Create Content
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredContent.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ContentCard
                  content={item}
                  onShare={handleShare}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}