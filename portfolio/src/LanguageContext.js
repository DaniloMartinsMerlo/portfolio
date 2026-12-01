import { createContext, useContext, useEffect, useState } from 'react';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(
    () => window.localStorage.getItem('portfolio-language') || 'pt'
  );

  useEffect(() => {
    window.localStorage.setItem('portfolio-language', language);
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    document.title =
      language === 'pt'
        ? 'Danilo Martins Merlo | Engenharia de Computação • Dados • Full Stack • IA'
        : 'Danilo Martins Merlo | Computer Engineering • Data • Full Stack • AI';

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        language === 'pt'
          ? 'Portfólio de Danilo Martins Merlo — Engenharia da Computação (Inteli), Engenharia de Dados (Eletromidia), Desenvolvimento Full Stack, Sistemas Embarcados e IA.'
          : 'Portfolio of Danilo Martins Merlo — Computer Engineering (Inteli), Data Engineering (Eletromidia), Full-Stack Development, Embedded Systems, and AI.'
      );
    }
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'pt' ? 'en' : 'pt'));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
