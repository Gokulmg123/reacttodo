import React, { useState, useRef, useEffect } from 'react';

const Header = ({ title, currentLanguage, onLanguageChange }) => {
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'it', name: 'Italiano', flag: '🇮🇹' }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowLanguageMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLanguageSelect = (languageCode) => {
    onLanguageChange(languageCode);
    setShowLanguageMenu(false);
  };

  const getCurrentLanguage = () => {
    return languages.find(lang => lang.code === currentLanguage) || languages[0];
  };

  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">{title}</div>
        <div className="user-info">
          <div className="language-selector-header" ref={dropdownRef}>
            <button 
              className="language-trigger"
              onClick={() => setShowLanguageMenu(!showLanguageMenu)}
            >
              <span className="language-icon">
                {getCurrentLanguage().flag} {getCurrentLanguage().code.toUpperCase()}
              </span>
              <span className="dropdown-arrow">▼</span>
            </button>
            
            {showLanguageMenu && (
              <div className="language-dropdown">
                {languages.map(language => (
                  <button
                    key={language.code}
                    className={`language-option ${currentLanguage === language.code ? 'active' : ''}`}
                    onClick={() => handleLanguageSelect(language.code)}
                  >
                    <span className="language-flag">{language.flag}</span>
                    <span className="language-name">{language.name}</span>
                    <span className="language-code">{language.code.toUpperCase()}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;