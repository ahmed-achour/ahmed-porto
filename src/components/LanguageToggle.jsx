import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageToggle = () => {
  const { i18n } = useTranslation();
  const currentLanguage = i18n.language;

  const toggleLanguage = () => {
    const newLang = currentLanguage === 'en' ? 'ru' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="fixed z-[9999] top-4 left-4 md:left-10 px-4 py-2 bg-black text-white rounded-full text-sm font-light uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300 border border-white/20"
      aria-label={`Switch to ${currentLanguage === 'en' ? 'Russian' : 'English'}`}
    >
      {currentLanguage === 'en' ? 'RU' : 'EN'}
    </button>
  );
};

export default LanguageToggle;