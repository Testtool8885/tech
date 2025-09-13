import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, PlusCircle, FileText, User, Star, X } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { t } from '../../utils/languages';

interface NavigationProps {
  isOpen: boolean;
  onClose: () => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navigation({ isOpen, onClose, currentPage, onNavigate }: NavigationProps) {
  const { user, currentLanguage, logout } = useApp();

  const menuItems = [
    { id: 'dashboard', icon: Home, label: t('dashboard', currentLanguage) },
    { id: 'create', icon: PlusCircle, label: t('createContent', currentLanguage) },
    { id: 'content', icon: FileText, label: t('myContent', currentLanguage) },
    { id: 'profile', icon: User, label: t('profile', currentLanguage) },
  ];

  const handleNavigation = (page: string) => {
    onNavigate(page);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
          />
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed left-0 top-0 h-full w-80 bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    B
                  </div>
                  <div>
                    <h2 className="font-bold text-gray-900">BharatGenie</h2>
                    {user && <p className="text-sm text-gray-600">{user.name}</p>}
                  </div>
                </div>
                <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-lg">
                  <X size={20} />
                </button>
              </div>
            </div>

            {user && (
              <div className="p-4 bg-gradient-to-r from-orange-50 to-red-50">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-orange-600">{user.level}</div>
                    <div className="text-xs text-gray-600">{t('level', currentLanguage)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-emerald-600">{user.credits}</div>
                    <div className="text-xs text-gray-600">{t('credits', currentLanguage)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">{user.badges.length}</div>
                    <div className="text-xs text-gray-600">Badges</div>
                  </div>
                </div>
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>XP Progress</span>
                    <span>{user.xp % 100}/100</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(user.xp % 100)}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            )}

            <nav className="flex-1 p-4">
              {menuItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => handleNavigation(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-colors ${
                    currentPage === item.id 
                      ? 'bg-orange-100 text-orange-600 border border-orange-200' 
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <item.icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </nav>

            {user && (
              <div className="p-4 border-t border-gray-200">
                <button
                  onClick={logout}
                  className="w-full p-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors font-medium"
                >
                  Logout
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}