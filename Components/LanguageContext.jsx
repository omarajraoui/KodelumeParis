import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { LanguageContext, supportedLanguages, useLanguage } from './language-state';

function getInitialLanguage() {
  const saved = window.localStorage.getItem('kodelume-language');
  if (supportedLanguages.includes(saved)) return saved;
  const browserLanguage = window.navigator.language?.slice(0, 2).toLowerCase();
  return supportedLanguages.includes(browserLanguage) ? browserLanguage : 'fr';
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    window.localStorage.setItem('kodelume-language', language);
  }, [language]);

  const translate = useCallback((french, english, spanish) => {
    if (language === 'en') return english;
    if (language === 'es') return spanish || english;
    return french;
  }, [language]);

  const value = useMemo(() => ({ language, setLanguage, translate }), [language, translate]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function LanguageSwitcher() {
  const { language, setLanguage, translate } = useLanguage();
  return (
    <div className="languages" role="group" aria-label={translate('Choisir la langue', 'Choose language', 'Elegir idioma')}>
      {supportedLanguages.map((item) => <button key={item} type="button" lang={item} onClick={() => setLanguage(item)} aria-pressed={language === item}>{item.toUpperCase()}</button>)}
    </div>
  );
}
