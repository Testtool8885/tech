import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wand2, Mic, Languages, Sparkles } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { t, languages } from '../../utils/languages';

interface CreateContentProps {
  onBack: () => void;
}

export function CreateContent({ onBack }: CreateContentProps) {
  const { generateContent, isLoading, currentLanguage, festivals, user } = useApp();
  const [contentType, setContentType] = useState<'post' | 'poster' | 'greeting' | 'catalog'>('post');
  const [prompt, setPrompt] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);
  const [selectedFestival, setSelectedFestival] = useState<string>('');
  const [isListening, setIsListening] = useState(false);

  const contentTypes = [
    { id: 'post', label: 'Social Post', icon: '📝', description: 'Engaging social media posts' },
    { id: 'poster', label: 'Poster', icon: '🎨', description: 'Eye-catching promotional posters' },
    { id: 'greeting', label: 'Greeting', icon: '🎉', description: 'Festival & occasion greetings' },
    { id: 'catalog', label: 'Catalog', icon: '📋', description: 'Product catalogs & lists' },
  ];

  const upcomingFestivals = festivals
    .filter(f => f.date > new Date())
    .sort((a, b) => a.date.getTime() - b.date.getTime())
    .slice(0, 5);

  const handleVoiceInput = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice input not supported in your browser');
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();

    recognition.lang = selectedLanguage === 'hi' ? 'hi-IN' : 'en-US';
    recognition.continuous = false;
    recognition.interimResults = false;

    setIsListening(true);

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setPrompt(prev => prev + ' ' + transcript);
      setIsListening(false);
    };

    recognition.onerror = () => {
      setIsListening(false);
      alert('Voice recognition failed. Please try again.');
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    let finalPrompt = prompt;
    if (selectedFestival) {
      const festival = festivals.find(f => f.id === selectedFestival);
      if (festival) {
        finalPrompt += ` for ${festival.name} festival`;
      }
    }

    try {
      await generateContent(contentType, finalPrompt, selectedLanguage);
      setPrompt('');
      onBack();
    } catch (error) {
      alert('Failed to generate content. Please try again.');
    }
  };

  const getSamplePrompts = (type: string) => {
    const prompts = {
      post: [
        'Share our new product launch',
        'Promote weekend special offers',
        'Customer testimonial highlight',
        'Behind-the-scenes content'
      ],
      poster: [
        'Menu card for restaurant',
        'Sale announcement poster',
        'Event invitation design',
        'Product showcase banner'
      ],
      greeting: [
        'Diwali wishes for customers',
        'New Year greetings',
        'Thank you message',
        'Festival celebration post'
      ],
      catalog: [
        'Product price list',
        'Service menu catalog',
        'Wedding package options',
        'Seasonal collection showcase'
      ]
    };
    return prompts[type as keyof typeof prompts] || [];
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
          className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4"
        >
          <Wand2 size={24} />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('createContent', currentLanguage)}</h1>
        <p className="text-gray-600">Create AI-powered marketing content</p>
      </div>

      {/* Content Type Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Choose Content Type</h3>
        <div className="grid grid-cols-2 gap-3">
          {contentTypes.map((type) => (
            <Card
              key={type.id}
              className={`p-4 cursor-pointer transition-all ${
                contentType === type.id
                  ? 'ring-2 ring-purple-500 bg-purple-50'
                  : 'hover:shadow-md'
              }`}
              onClick={() => setContentType(type.id as any)}
            >
              <div className="text-center">
                <div className="text-2xl mb-2">{type.icon}</div>
                <div className="font-medium text-gray-900 text-sm">{type.label}</div>
                <div className="text-xs text-gray-500 mt-1">{type.description}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Language Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
          <Languages size={20} />
          Content Language
        </h3>
        <div className="flex flex-wrap gap-2">
          {Object.entries(languages).map(([code, name]) => (
            <Badge
              key={code}
              variant={selectedLanguage === code ? 'primary' : 'secondary'}
              className={`cursor-pointer ${
                selectedLanguage === code ? '' : 'opacity-70 hover:opacity-100'
              }`}
              onClick={() => setSelectedLanguage(code)}
            >
              {name}
            </Badge>
          ))}
        </div>
      </div>

      {/* Festival Selection */}
      {upcomingFestivals.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-3">Festival Theme (Optional)</h3>
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={!selectedFestival ? 'primary' : 'secondary'}
              className="cursor-pointer"
              onClick={() => setSelectedFestival('')}
            >
              No Festival
            </Badge>
            {upcomingFestivals.map((festival) => (
              <Badge
                key={festival.id}
                variant={selectedFestival === festival.id ? 'primary' : 'secondary'}
                className="cursor-pointer"
                onClick={() => setSelectedFestival(festival.id)}
              >
                {festival.name}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Prompt Input */}
      <div>
        <h3 className="text-lg font-semibold mb-3">Describe Your Content</h3>
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`Example: ${getSamplePrompts(contentType)[0]}`}
            className="w-full p-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 resize-none h-32"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleVoiceInput}
            disabled={isListening}
            className={`absolute bottom-3 right-3 p-2 rounded-lg transition-colors ${
              isListening
                ? 'bg-red-500 text-white animate-pulse'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Mic size={18} />
          </motion.button>
        </div>
      </div>

      {/* Sample Prompts */}
      <div>
        <h4 className="font-medium text-gray-700 mb-2">Quick Ideas:</h4>
        <div className="flex flex-wrap gap-2">
          {getSamplePrompts(contentType).slice(0, 3).map((sample, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPrompt(sample)}
              className="text-sm px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              {sample}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Credits Info */}
      <Card className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50">
        <div className="flex items-center gap-3">
          <Sparkles size={20} className="text-blue-600" />
          <div>
            <p className="font-medium text-blue-900">
              Credits: {user?.credits || 0} remaining
            </p>
            <p className="text-sm text-blue-700">
              Each generation uses 1 credit
            </p>
          </div>
        </div>
      </Card>

      {/* Generate Button */}
      <div className="flex gap-3">
        <Button
          variant="outline"
          onClick={onBack}
          className="flex-1"
        >
          Back
        </Button>
        <Button
          onClick={handleGenerate}
          loading={isLoading}
          disabled={!prompt.trim() || (user?.credits || 0) < 1}
          className="flex-2"
          size="lg"
        >
          <Wand2 size={18} className="mr-2" />
          Generate Content
        </Button>
      </div>
    </motion.div>
  );
}