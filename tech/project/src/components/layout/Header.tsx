import React from 'react';
import { motion } from 'framer-motion';
import { Bell, Settings, Menu } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Badge } from '../ui/Badge';
import { t } from '../../utils/languages';

interface HeaderProps {
  onMenuClick: () => void;
  title: string;
}

export function Header({ onMenuClick, title }: HeaderProps) {
  const { user, currentLanguage } = useApp();

  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-3 sticky top-0 z-50 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={onMenuClick} className="p-1 hover:bg-white/20 rounded-lg transition-colors">
            <Menu size={24} />
          </button>
          <div>
            <h1 className="text-lg font-bold">{title}</h1>
            {user && (
              <p className="text-sm opacity-90">
                {t('level', currentLanguage)} {user.level} • {user.credits} {t('credits', currentLanguage)}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {user && (
            <>
              <Badge variant="secondary" size="sm">
                XP: {user.xp}
              </Badge>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors relative">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                <Settings size={20} />
              </button>
            </>
          )}
        </div>
      </div>
    </motion.header>
  );
}