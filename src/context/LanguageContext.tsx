import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'sw';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'Home': 'Home',
    'Rooms & Rates': 'Rooms & Rates',
    'Dining': 'Dining',
    'Services': 'Services',
    'Events': 'Events',
    'Gallery': 'Gallery',
    'About': 'About',
    'Contact': 'Contact',
    'Book Your Stay': 'Book Your Stay',
    'WhatsApp Us': 'WhatsApp Us',
    'Explore Rooms': 'Explore Rooms',
    'Check Availability': 'Check Availability',
  },
  sw: {
    'Home': 'Nyumbani',
    'Rooms & Rates': 'Vyumba na Bei',
    'Dining': 'Mkahawa',
    'Services': 'Huduma',
    'Events': 'Mikutano',
    'Gallery': 'Picha',
    'About': 'Kuhusu Sisi',
    'Contact': 'Mawasiliano',
    'Book Your Stay': 'Weka Nafasi',
    'WhatsApp Us': 'Tuma WhatsApp',
    'Explore Rooms': 'Angalia Vyumba',
    'Check Availability': 'Angalia Nafasi',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
