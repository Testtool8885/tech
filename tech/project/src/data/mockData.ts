import { User, Content, Festival, Template, Badge } from '../types';

export const mockBadges: Badge[] = [
  {
    id: '1',
    name: 'First Content',
    description: 'Created your first piece of content',
    icon: '🎯',
    unlockedAt: new Date(),
  },
  {
    id: '2',
    name: 'Social Sharer',
    description: 'Shared content on social media',
    icon: '📱',
    unlockedAt: new Date(),
  },
  {
    id: '3',
    name: 'Festival Expert',
    description: 'Created festival-themed content',
    icon: '🎊',
    unlockedAt: new Date(),
  },
];

export const mockUser: User = {
  id: '1',
  phone: '+91-9876543210',
  name: 'Priya Sharma',
  language: 'hi',
  businessType: 'restaurant',
  subscriptionTier: 'basic',
  credits: 50,
  level: 3,
  xp: 250,
  badges: mockBadges,
  createdAt: new Date(),
};

export const mockContent: Content[] = [
  {
    id: '1',
    userId: '1',
    type: 'post',
    title: 'Diwali Special Offer',
    description: 'Festival marketing post for restaurant',
    content: '🪔 दिवाली की हार्दिक शुभकामनाएं! हमारे रेस्तरां में आज विशेष छूट। स्वादिष्ट भोजन के साथ मनाएं रोशनी का त्योहार! 🍽️ #Diwali #FoodLove #SpecialOffer',
    language: 'hi',
    festival: 'diwali',
    engagement: { views: 127, likes: 45, shares: 12 },
    createdAt: new Date('2024-01-10'),
  },
  {
    id: '2',
    userId: '1',
    type: 'poster',
    title: 'New Menu Launch',
    description: 'Promotional poster for new dishes',
    content: 'नया मेनू लॉन्च! 🍛 Authentic Indian flavors with modern twist. Visit today aur taste karo amazing dishes! 📍 Location: Main Market',
    language: 'hinglish',
    imageUrl: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=400',
    engagement: { views: 89, likes: 23, shares: 8 },
    createdAt: new Date('2024-01-08'),
  },
  {
    id: '3',
    userId: '1',
    type: 'greeting',
    title: 'Holi Wishes',
    description: 'Festival greeting for customers',
    content: '🌈 होली के रंगों से भरा हो आपका जीवन! Colors of joy aur happiness se bhari ho aapki zindagi. Happy Holi from our restaurant family! 🎨',
    language: 'hinglish',
    festival: 'holi',
    engagement: { views: 156, likes: 67, shares: 23 },
    createdAt: new Date('2024-01-05'),
  },
];

export const mockFestivals: Festival[] = [
  {
    id: '1',
    name: 'Diwali',
    date: new Date('2024-11-01'),
    description: 'Festival of Lights',
    marketingTips: [
      'Offer special discounts and combos',
      'Use golden and warm color themes',
      'Share traditional recipes and stories',
      'Create lighting-themed content'
    ],
    colors: ['#FFD700', '#FF6B35', '#8B4513'],
    keywords: ['diwali', 'lights', 'celebration', 'gold', 'prosperity', 'family']
  },
  {
    id: '2',
    name: 'Holi',
    date: new Date('2024-03-25'),
    description: 'Festival of Colors',
    marketingTips: [
      'Use vibrant, colorful imagery',
      'Promote colorful food items',
      'Share joy and celebration messages',
      'Create interactive content'
    ],
    colors: ['#FF1493', '#00CED1', '#32CD32', '#FF4500'],
    keywords: ['holi', 'colors', 'joy', 'celebration', 'spring', 'community']
  },
  {
    id: '3',
    name: 'Eid',
    date: new Date('2024-04-21'),
    description: 'Festival of Breaking Fast',
    marketingTips: [
      'Focus on family and community',
      'Highlight special Eid dishes',
      'Use crescent moon imagery',
      'Share messages of peace and togetherness'
    ],
    colors: ['#228B22', '#FFD700', '#FFFFFF'],
    keywords: ['eid', 'celebration', 'family', 'peace', 'community', 'blessing']
  },
];

export const mockTemplates: Template[] = [
  {
    id: '1',
    type: 'post',
    name: 'Festival Special',
    preview: 'Create engaging festival posts with cultural elements',
    description: 'Perfect for festival marketing with local language support',
    languages: ['hi', 'en', 'hinglish'],
    premium: false,
  },
  {
    id: '2',
    type: 'poster',
    name: 'Product Showcase',
    preview: 'Beautiful product posters with pricing and offers',
    description: 'Showcase your products with professional designs',
    languages: ['hi', 'en', 'ta', 'te'],
    premium: true,
  },
  {
    id: '3',
    type: 'greeting',
    name: 'Customer Appreciation',
    preview: 'Thank your customers with personalized messages',
    description: 'Build customer relationships with heartfelt greetings',
    languages: ['hi', 'en', 'hinglish'],
    premium: false,
  },
];