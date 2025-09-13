export interface User {
  id: string;
  phone: string;
  name: string;
  language: string;
  businessType: string;
  subscriptionTier: 'free' | 'basic' | 'premium';
  credits: number;
  level: number;
  xp: number;
  badges: Badge[];
  createdAt: Date;
}

export interface Business {
  id: string;
  userId: string;
  name: string;
  type: string;
  description: string;
  location: string;
  targetAudience: string;
}

export interface Content {
  id: string;
  userId: string;
  type: 'post' | 'poster' | 'greeting' | 'catalog';
  title: string;
  description: string;
  content: string;
  imageUrl?: string;
  language: string;
  festival?: string;
  engagement: {
    views: number;
    likes: number;
    shares: number;
  };
  createdAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt: Date;
}

export interface Festival {
  id: string;
  name: string;
  date: Date;
  description: string;
  marketingTips: string[];
  colors: string[];
  keywords: string[];
}

export interface Template {
  id: string;
  type: 'post' | 'poster' | 'greeting' | 'catalog';
  name: string;
  preview: string;
  description: string;
  languages: string[];
  premium: boolean;
}