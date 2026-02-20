import React, { useState, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import './LanguageSelector.css';

export interface SupportedLanguage {
  code: string;
  name: string;
  nativeName: string;
  region: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: SupportedLanguage[] = [
  // English variants
  { code: 'en-US', name: 'English (US)', nativeName: 'English (US)', region: 'United States', flag: '🇺🇸' },
  { code: 'en-GB', name: 'English (UK)', nativeName: 'English (UK)', region: 'United Kingdom', flag: '🇬🇧' },
  { code: 'en-AU', name: 'English (AU)', nativeName: 'English (AU)', region: 'Australia', flag: '🇦🇺' },
  { code: 'en-CA', name: 'English (CA)', nativeName: 'English (CA)', region: 'Canada', flag: '🇨🇦' },
  { code: 'en-IN', name: 'English (India)', nativeName: 'English (India)', region: 'India', flag: '🇮🇳' },
  
  // Indian Languages
  { code: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी', region: 'India', flag: '🇮🇳' },
  { code: 'kn-IN', name: 'Kannada', nativeName: 'ಕನ್ನಡ', region: 'India', flag: '🇮🇳' },
  { code: 'ta-IN', name: 'Tamil', nativeName: 'தமிழ்', region: 'India', flag: '🇮🇳' },
  { code: 'te-IN', name: 'Telugu', nativeName: 'తెలుగు', region: 'India', flag: '🇮🇳' },
  { code: 'ml-IN', name: 'Malayalam', nativeName: 'മലയാളം', region: 'India', flag: '🇮🇳' },
  { code: 'gu-IN', name: 'Gujarati', nativeName: 'ગુજરાતી', region: 'India', flag: '🇮🇳' },
  { code: 'bn-IN', name: 'Bengali', nativeName: 'বাংলা', region: 'India', flag: '🇮🇳' },
  { code: 'mr-IN', name: 'Marathi', nativeName: 'मराठी', region: 'India', flag: '🇮🇳' },
  { code: 'pa-IN', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', region: 'India', flag: '🇮🇳' },
  { code: 'or-IN', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', region: 'India', flag: '🇮🇳' },
  { code: 'as-IN', name: 'Assamese', nativeName: 'অসমীয়া', region: 'India', flag: '🇮🇳' },
  
  // Major World Languages
  { code: 'es-ES', name: 'Spanish (Spain)', nativeName: 'Español (España)', region: 'Spain', flag: '🇪🇸' },
  { code: 'es-MX', name: 'Spanish (Mexico)', nativeName: 'Español (México)', region: 'Mexico', flag: '🇲🇽' },
  { code: 'fr-FR', name: 'French', nativeName: 'Français', region: 'France', flag: '🇫🇷' },
  { code: 'de-DE', name: 'German', nativeName: 'Deutsch', region: 'Germany', flag: '🇩🇪' },
  { code: 'it-IT', name: 'Italian', nativeName: 'Italiano', region: 'Italy', flag: '🇮🇹' },
  { code: 'pt-BR', name: 'Portuguese (Brazil)', nativeName: 'Português (Brasil)', region: 'Brazil', flag: '🇧🇷' },
  { code: 'pt-PT', name: 'Portuguese (Portugal)', nativeName: 'Português (Portugal)', region: 'Portugal', flag: '🇵🇹' },
  { code: 'ru-RU', name: 'Russian', nativeName: 'Русский', region: 'Russia', flag: '🇷🇺' },
  { code: 'zh-CN', name: 'Chinese (Simplified)', nativeName: '中文 (简体)', region: 'China', flag: '🇨🇳' },
  { code: 'zh-TW', name: 'Chinese (Traditional)', nativeName: '中文 (繁體)', region: 'Taiwan', flag: '🇹🇼' },
  { code: 'ja-JP', name: 'Japanese', nativeName: '日本語', region: 'Japan', flag: '🇯🇵' },
  { code: 'ko-KR', name: 'Korean', nativeName: '한국어', region: 'South Korea', flag: '🇰🇷' },
  { code: 'ar-SA', name: 'Arabic', nativeName: 'العربية', region: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'th-TH', name: 'Thai', nativeName: 'ไทย', region: 'Thailand', flag: '🇹🇭' },
  { code: 'vi-VN', name: 'Vietnamese', nativeName: 'Tiếng Việt', region: 'Vietnam', flag: '🇻🇳' },
  { code: 'id-ID', name: 'Indonesian', nativeName: 'Bahasa Indonesia', region: 'Indonesia', flag: '🇮🇩' },
  { code: 'ms-MY', name: 'Malay', nativeName: 'Bahasa Melayu', region: 'Malaysia', flag: '🇲🇾' },
  { code: 'tr-TR', name: 'Turkish', nativeName: 'Türkçe', region: 'Turkey', flag: '🇹🇷' },
  { code: 'nl-NL', name: 'Dutch', nativeName: 'Nederlands', region: 'Netherlands', flag: '🇳🇱' },
  { code: 'sv-SE', name: 'Swedish', nativeName: 'Svenska', region: 'Sweden', flag: '🇸🇪' },
  { code: 'no-NO', name: 'Norwegian', nativeName: 'Norsk', region: 'Norway', flag: '🇳🇴' },
  { code: 'da-DK', name: 'Danish', nativeName: 'Dansk', region: 'Denmark', flag: '🇩🇰' },
  { code: 'fi-FI', name: 'Finnish', nativeName: 'Suomi', region: 'Finland', flag: '🇫🇮' },
  { code: 'pl-PL', name: 'Polish', nativeName: 'Polski', region: 'Poland', flag: '🇵🇱' },
  { code: 'cs-CZ', name: 'Czech', nativeName: 'Čeština', region: 'Czech Republic', flag: '🇨🇿' },
  { code: 'hu-HU', name: 'Hungarian', nativeName: 'Magyar', region: 'Hungary', flag: '🇭🇺' },
  { code: 'ro-RO', name: 'Romanian', nativeName: 'Română', region: 'Romania', flag: '🇷🇴' },
  { code: 'sk-SK', name: 'Slovak', nativeName: 'Slovenčina', region: 'Slovakia', flag: '🇸🇰' },
  { code: 'bg-BG', name: 'Bulgarian', nativeName: 'Български', region: 'Bulgaria', flag: '🇧🇬' },
  { code: 'hr-HR', name: 'Croatian', nativeName: 'Hrvatski', region: 'Croatia', flag: '🇭🇷' },
  { code: 'sl-SI', name: 'Slovenian', nativeName: 'Slovenščina', region: 'Slovenia', flag: '🇸🇮' },
  { code: 'et-EE', name: 'Estonian', nativeName: 'Eesti', region: 'Estonia', flag: '🇪🇪' },
  { code: 'lv-LV', name: 'Latvian', nativeName: 'Latviešu', region: 'Latvia', flag: '🇱🇻' },
  { code: 'lt-LT', name: 'Lithuanian', nativeName: 'Lietuvių', region: 'Lithuania', flag: '🇱🇹' },
];

// Common language groups for easy selection
export const LANGUAGE_GROUPS = {
  'Indian Languages': ['hi-IN', 'kn-IN', 'ta-IN', 'te-IN', 'ml-IN', 'gu-IN', 'bn-IN', 'mr-IN', 'pa-IN', 'or-IN', 'as-IN'],
  'English Variants': ['en-US', 'en-GB', 'en-AU', 'en-CA', 'en-IN'],
  'European Languages': ['es-ES', 'fr-FR', 'de-DE', 'it-IT', 'pt-PT', 'ru-RU', 'nl-NL', 'sv-SE', 'no-NO', 'da-DK', 'fi-FI', 'pl-PL'],
  'Asian Languages': ['zh-CN', 'zh-TW', 'ja-JP', 'ko-KR', 'th-TH', 'vi-VN', 'id-ID', 'ms-MY'],
  'Arabic & Middle Eastern': ['ar-SA', 'tr-TR'],
  'Americas': ['es-MX', 'pt-BR'],
};

interface LanguageSelectorProps {
  selectedLanguage: string;
  onLanguageChange: (languageCode: string) => void;
  autoDetect?: boolean;
  onAutoDetectChange?: (enabled: boolean) => void;
  className?: string;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  selectedLanguage,
  onLanguageChange,
  autoDetect = false,
  onAutoDetectChange,
  className = ''
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeGroup, setActiveGroup] = useState<string | null>(null);

  const selectedLang = SUPPORTED_LANGUAGES.find(lang => lang.code === selectedLanguage);
  
  // Filter languages based on search term
  const filteredLanguages = SUPPORTED_LANGUAGES.filter(lang =>
    lang.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lang.nativeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lang.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group filtered languages
  const groupedLanguages = Object.entries(LANGUAGE_GROUPS).reduce((acc, [groupName, codes]) => {
    const groupLangs = filteredLanguages.filter(lang => codes.includes(lang.code));
    if (groupLangs.length > 0) {
      acc[groupName] = groupLangs;
    }
    return acc;
  }, {} as Record<string, SupportedLanguage[]>);

  // Languages not in any group
  const ungroupedLanguages = filteredLanguages.filter(lang => 
    !Object.values(LANGUAGE_GROUPS).flat().includes(lang.code)
  );

  const handleLanguageSelect = (languageCode: string) => {
    onLanguageChange(languageCode);
    setIsOpen(false);
    setSearchTerm('');
  };

  const handleAutoDetectToggle = () => {
    if (onAutoDetectChange) {
      onAutoDetectChange(!autoDetect);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.language-selector')) {
        setIsOpen(false);
        setSearchTerm('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`language-selector ${className}`}>
      {/* Auto-detect toggle */}
      {onAutoDetectChange && (
        <div className="auto-detect-toggle">
          <label className="auto-detect-label">
            <input
              type="checkbox"
              checked={autoDetect}
              onChange={handleAutoDetectToggle}
              className="auto-detect-checkbox"
            />
            <span className="auto-detect-text">🌐 Auto-detect language</span>
          </label>
        </div>
      )}

      {/* Language selector */}
      <div className="language-selector-container">
        <button
          className={`language-selector-button ${isOpen ? 'open' : ''}`}
          onClick={() => setIsOpen(!isOpen)}
          disabled={autoDetect}
          title={autoDetect ? 'Auto-detection enabled' : 'Select language'}
        >
          <Globe size={16} className="globe-icon" />
          <span className="selected-language">
            {selectedLang ? (
              <>
                <span className="flag">{selectedLang.flag}</span>
                <span className="native-name">{selectedLang.nativeName}</span>
                <span className="english-name">({selectedLang.name})</span>
              </>
            ) : (
              'Select Language'
            )}
          </span>
          <ChevronDown size={16} className={`chevron ${isOpen ? 'rotated' : ''}`} />
        </button>

        {isOpen && !autoDetect && (
          <div className="language-dropdown">
            {/* Search input */}
            <div className="search-container">
              <input
                type="text"
                placeholder="Search languages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="language-search"
                autoFocus
              />
            </div>

            <div className="language-list">
              {/* Grouped languages */}
              {Object.entries(groupedLanguages).map(([groupName, languages]) => (
                <div key={groupName} className="language-group">
                  <button
                    className={`group-header ${activeGroup === groupName ? 'active' : ''}`}
                    onClick={() => setActiveGroup(activeGroup === groupName ? null : groupName)}
                  >
                    <span className="group-name">{groupName}</span>
                    <ChevronDown size={14} className={`group-chevron ${activeGroup === groupName ? 'rotated' : ''}`} />
                  </button>
                  
                  {(activeGroup === groupName || searchTerm) && (
                    <div className="group-languages">
                      {languages.map((language) => (
                        <button
                          key={language.code}
                          className={`language-option ${selectedLanguage === language.code ? 'selected' : ''}`}
                          onClick={() => handleLanguageSelect(language.code)}
                        >
                          <span className="flag">{language.flag}</span>
                          <div className="language-names">
                            <span className="native-name">{language.nativeName}</span>
                            <span className="english-name">{language.name}</span>
                          </div>
                          {selectedLanguage === language.code && (
                            <Check size={16} className="check-icon" />
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Ungrouped languages */}
              {ungroupedLanguages.length > 0 && (
                <div className="language-group">
                  <div className="group-header">
                    <span className="group-name">Other Languages</span>
                  </div>
                  <div className="group-languages">
                    {ungroupedLanguages.map((language) => (
                      <button
                        key={language.code}
                        className={`language-option ${selectedLanguage === language.code ? 'selected' : ''}`}
                        onClick={() => handleLanguageSelect(language.code)}
                      >
                        <span className="flag">{language.flag}</span>
                        <div className="language-names">
                          <span className="native-name">{language.nativeName}</span>
                          <span className="english-name">{language.name}</span>
                        </div>
                        {selectedLanguage === language.code && (
                          <Check size={16} className="check-icon" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredLanguages.length === 0 && (
                <div className="no-results">
                  <p>No languages found matching "{searchTerm}"</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageSelector;