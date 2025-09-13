import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Smartphone, ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { useApp } from '../../contexts/AppContext';
import { t, languages } from '../../utils/languages';

export function LoginScreen() {
  const { login, isLoading, currentLanguage, setLanguage } = useApp();
  const [phone, setPhone] = useState('');
  const [otp, setOTP] = useState('');
  const [step, setStep] = useState<'phone' | 'otp' | 'language'>('language');
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage);

  const handleSendOTP = () => {
    if (phone.length >= 10) {
      setStep('otp');
    }
  };

  const handleVerifyOTP = async () => {
    const success = await login(phone, otp);
    if (!success) {
      alert('Invalid OTP. Please try 1234 for demo.');
    }
  };

  const handleLanguageSelect = (lang: string) => {
    setSelectedLanguage(lang);
    setLanguage(lang);
    setStep('phone');
  };

  if (step === 'language') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-emerald-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg"
            >
              भ
            </motion.div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">BharatGenie</h1>
            <p className="text-gray-600">AI-powered marketing for Indian businesses</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-semibold text-center mb-6">Select Your Language</h2>
            <div className="space-y-3">
              {Object.entries(languages).map(([code, name]) => (
                <motion.button
                  key={code}
                  onClick={() => handleLanguageSelect(code)}
                  className={`w-full p-4 rounded-xl text-left border-2 transition-all ${
                    selectedLanguage === code
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="font-medium text-gray-900">{name}</div>
                  <div className="text-sm text-gray-500">{code.toUpperCase()}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-emerald-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg"
          >
            भ
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{t('welcome', currentLanguage)}</h1>
          <p className="text-gray-600">{t('subtitle', currentLanguage)}</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6">
          {step === 'phone' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-xl font-semibold mb-6 text-center">{t('loginWithOTP', currentLanguage)}</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {t('enterPhone', currentLanguage)}
                  </label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg"
                      placeholder="+91 9876543210"
                    />
                  </div>
                </div>

                <Button
                  onClick={handleSendOTP}
                  disabled={phone.length < 10}
                  className="w-full"
                  size="lg"
                >
                  {t('sendOTP', currentLanguage)}
                  <ArrowRight size={20} className="ml-2" />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'otp' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-xl font-semibold mb-6 text-center">{t('enterOTP', currentLanguage)}</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    OTP sent to {phone}
                  </label>
                  <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOTP(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-lg text-center tracking-widest"
                    placeholder="1234"
                    maxLength={4}
                  />
                  <p className="text-xs text-gray-500 mt-1 text-center">
                    Demo: Use 1234 as OTP
                  </p>
                </div>

                <Button
                  onClick={handleVerifyOTP}
                  loading={isLoading}
                  disabled={otp.length < 4}
                  className="w-full"
                  size="lg"
                >
                  {t('verify', currentLanguage)}
                </Button>

                <button
                  onClick={() => setStep('phone')}
                  className="w-full text-orange-600 font-medium py-2 hover:underline"
                >
                  Change Phone Number
                </button>
              </div>
            </motion.div>
          )}
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => setStep('language')}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Change Language
          </button>
        </div>
      </motion.div>
    </div>
  );
}