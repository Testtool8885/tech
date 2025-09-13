import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { User, Content, Festival, Template } from '../types';
import { mockUser, mockContent, mockFestivals, mockTemplates } from '../data/mockData';

interface AppState {
  user: User | null;
  content: Content[];
  festivals: Festival[];
  templates: Template[];
  currentLanguage: string;
  isLoading: boolean;
  isOffline: boolean;
}

interface AppContextType extends AppState {
  login: (phone: string, otp: string) => Promise<boolean>;
  logout: () => void;
  setLanguage: (language: string) => void;
  generateContent: (type: string, prompt: string, language: string) => Promise<Content>;
  addXP: (amount: number) => void;
  updateCredits: (amount: number) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialState: AppState = {
  user: null,
  content: [],
  festivals: mockFestivals,
  templates: mockTemplates,
  currentLanguage: 'en',
  isLoading: false,
  isOffline: false,
};

type AppAction = 
  | { type: 'SET_USER'; payload: User }
  | { type: 'SET_LANGUAGE'; payload: string }
  | { type: 'ADD_CONTENT'; payload: Content }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_OFFLINE'; payload: boolean }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'UPDATE_CREDITS'; payload: number }
  | { type: 'LOGOUT' };

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload, content: mockContent };
    case 'SET_LANGUAGE':
      return { ...state, currentLanguage: action.payload };
    case 'ADD_CONTENT':
      return { ...state, content: [action.payload, ...state.content] };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'SET_OFFLINE':
      return { ...state, isOffline: action.payload };
    case 'ADD_XP':
      if (!state.user) return state;
      const newXP = state.user.xp + action.payload;
      const newLevel = Math.floor(newXP / 100) + 1;
      return {
        ...state,
        user: { ...state.user, xp: newXP, level: newLevel }
      };
    case 'UPDATE_CREDITS':
      if (!state.user) return state;
      return {
        ...state,
        user: { ...state.user, credits: Math.max(0, state.user.credits + action.payload) }
      };
    case 'LOGOUT':
      return { ...initialState, festivals: state.festivals, templates: state.templates };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    // Check online status
    const handleOnline = () => dispatch({ type: 'SET_OFFLINE', payload: false });
    const handleOffline = () => dispatch({ type: 'SET_OFFLINE', payload: true });

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('bharatgenie-user');
    if (storedUser) {
      dispatch({ type: 'SET_USER', payload: JSON.parse(storedUser) });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const login = async (phone: string, otp: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    if (otp === '1234') {
      const user = { ...mockUser, phone };
      dispatch({ type: 'SET_USER', payload: user });
      localStorage.setItem('bharatgenie-user', JSON.stringify(user));
      dispatch({ type: 'SET_LOADING', payload: false });
      return true;
    }
    
    dispatch({ type: 'SET_LOADING', payload: false });
    return false;
  };

  const logout = () => {
    localStorage.removeItem('bharatgenie-user');
    dispatch({ type: 'LOGOUT' });
  };

  const setLanguage = (language: string) => {
    dispatch({ type: 'SET_LANGUAGE', payload: language });
  };

  const generateContent = async (type: string, prompt: string, language: string): Promise<Content> => {
    dispatch({ type: 'SET_LOADING', payload: true });
    
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const content: Content = {
      id: Date.now().toString(),
      userId: state.user!.id,
      type: type as 'post' | 'poster' | 'greeting' | 'catalog',
      title: `Generated ${type}`,
      description: prompt,
      content: getGeneratedContent(type, prompt, language),
      language,
      engagement: { views: 0, likes: 0, shares: 0 },
      createdAt: new Date(),
    };

    dispatch({ type: 'ADD_CONTENT', payload: content });
    dispatch({ type: 'UPDATE_CREDITS', payload: -1 });
    dispatch({ type: 'ADD_XP', payload: 10 });
    dispatch({ type: 'SET_LOADING', payload: false });
    
    return content;
  };

  const addXP = (amount: number) => {
    dispatch({ type: 'ADD_XP', payload: amount });
  };

  const updateCredits = (amount: number) => {
    dispatch({ type: 'UPDATE_CREDITS', payload: amount });
  };

  const contextValue: AppContextType = {
    ...state,
    login,
    logout,
    setLanguage,
    generateContent,
    addXP,
    updateCredits,
  };

  return (
    <AppContext.Provider value={contextValue}>
      {children}
    </AppContext.Provider>
  );
}

function getGeneratedContent(type: string, prompt: string, language: string): string {
  const templates = {
    post: {
      en: "🚀 Exciting news from our business! Your prompt inspired us to share: Transform your business dreams into reality with innovative solutions. #Business #Growth #Innovation",
      hi: "🚀 हमारे व्यवसाय से रोमांचक समाचार! आपके सुझाव से प्रेरणा मिली: नवाचार के साथ अपने व्यावसायिक सपनों को साकार करें। #व्यवसाय #विकास #नवाचार",
      hinglish: "🚀 Exciting news from hamara business! Aapke prompt ne inspire kiya: Transform karo apne business dreams ko reality mein innovative solutions ke saath. #Business #Growth #Innovation"
    },
    greeting: {
      en: "🎉 Wishing you prosperity and joy! May this festival bring new opportunities and endless happiness to your business and family.",
      hi: "🎉 आपको समृद्धि और खुशी की शुभकामनाएं! यह त्योहार आपके व्यवसाय और परिवार के लिए नए अवसर और अनंत खुशियां लेकर आए।",
      hinglish: "🎉 Wishing you prosperity aur joy! May ye festival bring new opportunities aur endless happiness to aapke business aur family."
    }
  };

  return templates[type as keyof typeof templates]?.[language as keyof typeof templates.post] || templates.post.en;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}