import React from 'react';

const LanguageSelector = ({ currentLanguage, onLanguageChange, translations }) => {
  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' }
  ];

  return (
    <div className="language-selector">
      <h3>{translations?.selectLanguage || "Select Language"}</h3>
      <div className="language-buttons">
        {languages.map(lang => (
          <button
            key={lang.code}
            className={`lang-btn ${currentLanguage === lang.code ? 'active' : ''}`}
            onClick={() => onLanguageChange(lang.code)}
          >
            {lang.flag} {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;