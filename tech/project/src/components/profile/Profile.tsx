import React from 'react';
import { motion } from 'framer-motion';
import { User, Crown, Star, CreditCard, LogOut, Settings, Globe } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { t, languages } from '../../utils/languages';

export function Profile() {
  const { user, currentLanguage, setLanguage, logout } = useApp();

  if (!user) return null;

  const subscriptionTiers = {
    free: { name: 'Free', color: 'text-gray-600', bgColor: 'bg-gray-100' },
    basic: { name: 'Basic', color: 'text-blue-600', bgColor: 'bg-blue-100' },
    premium: { name: 'Premium', color: 'text-purple-600', bgColor: 'bg-purple-100' },
  };

  const currentTier = subscriptionTiers[user.subscriptionTier];

  const handleUpgrade = () => {
    alert('Subscription upgrade coming soon!');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="p-4 space-y-6 pb-20"
    >
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4"
        >
          <User size={32} />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
        <p className="text-gray-600">{user.phone}</p>
      </div>

      {/* Stats Card */}
      <Card className="p-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="flex items-center justify-center mb-2">
              <Crown size={20} className="text-yellow-500 mr-1" />
              <span className="text-2xl font-bold text-gray-900">{user.level}</span>
            </div>
            <p className="text-sm text-gray-600">{t('level', currentLanguage)}</p>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <Star size={20} className="text-purple-500 mr-1" />
              <span className="text-2xl font-bold text-gray-900">{user.xp}</span>
            </div>
            <p className="text-sm text-gray-600">XP Points</p>
          </div>
          <div>
            <div className="flex items-center justify-center mb-2">
              <CreditCard size={20} className="text-emerald-500 mr-1" />
              <span className="text-2xl font-bold text-gray-900">{user.credits}</span>
            </div>
            <p className="text-sm text-gray-600">{t('credits', currentLanguage)}</p>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mt-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Progress to Level {user.level + 1}</span>
            <span>{user.xp % 100}/100 XP</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${(user.xp % 100)}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
            ></motion.div>
          </div>
        </div>
      </Card>

      {/* Subscription */}
      <Card className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Subscription</h3>
          <Badge 
            variant="primary" 
            className={`${currentTier.bgColor} ${currentTier.color}`}
          >
            {currentTier.name}
          </Badge>
        </div>
        <p className="text-gray-600 mb-4">
          {user.subscriptionTier === 'free' 
            ? 'Upgrade to unlock premium features and get more credits!'
            : 'Thank you for being a premium member!'
          }
        </p>
        {user.subscriptionTier === 'free' && (
          <Button onClick={handleUpgrade} className="w-full">
            <Crown size={18} className="mr-2" />
            Upgrade to Premium
          </Button>
        )}
      </Card>

      {/* Language Settings */}
      <Card className="p-6">
        <div className="flex items-center mb-4">
          <Globe size={20} className="text-gray-600 mr-2" />
          <h3 className="text-lg font-semibold">Language Preference</h3>
        </div>
        <div className="space-y-2">
          {Object.entries(languages).map(([code, name]) => (
            <motion.button
              key={code}
              onClick={() => setLanguage(code)}
              className={`w-full p-3 rounded-lg text-left transition-colors ${
                currentLanguage === code
                  ? 'bg-purple-100 text-purple-600 border border-purple-200'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {name}
            </motion.button>
          ))}
        </div>
      </Card>

      {/* Badges */}
      {user.badges.length > 0 && (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Star size={20} className="text-yellow-500" />
            Your Achievements
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {user.badges.map((badge) => (
              <motion.div
                key={badge.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 text-center border border-yellow-100"
              >
                <div className="text-2xl mb-2">{badge.icon}</div>
                <div className="font-medium text-gray-800 text-sm">{badge.name}</div>
                <div className="text-xs text-gray-600 mt-1">{badge.description}</div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {/* Actions */}
      <div className="space-y-3">
        <Button variant="outline" className="w-full">
          <Settings size={18} className="mr-2" />
          Settings
        </Button>
        <Button variant="outline" onClick={logout} className="w-full text-red-600 border-red-200 hover:bg-red-50">
          <LogOut size={18} className="mr-2" />
          Logout
        </Button>
      </div>
    </motion.div>
  );
}