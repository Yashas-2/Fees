/**
 * GoogleTranslate - Universal translation component with Google Translate API
 * Purpose: Translate content to any language using Google Translate API
 */

import React, { useState } from 'react';
import './GoogleTranslate.css';
import ReactDOM from 'react-dom';

interface GoogleTranslateProps {
  content: string | string[];
  onTranslated: (translated: string | string[], language: string) => void;
  className?: string;
  darkMode?: boolean;
}


interface Language {
  code: string;
  name: string;
  nativeName: string;
  flag: string;
}

interface TranslationCache {
  [key: string]: string; // key: `${sourceText}_${targetLang}`, value: translatedText
}

const GoogleTranslate: React.FC<GoogleTranslateProps> = ({
  content,
  onTranslated,
  className = '',
  darkMode = false
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [translationCache, setTranslationCache] = useState<TranslationCache>({});
  const [translationService, setTranslationService] = useState<string>('');

  // Comprehensive language list
  const languages: Language[] = [
    { code: 'auto', name: 'Auto-detect', nativeName: 'Auto-detect', flag: '🌐' },
    { code: 'af', name: 'Afrikaans', nativeName: 'Afrikaans', flag: '🇿🇦' },
    { code: 'sq', name: 'Albanian', nativeName: 'Shqip', flag: '🇦🇱' },
    { code: 'am', name: 'Amharic', nativeName: 'አማርኛ', flag: '🇪🇹' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' },
    { code: 'hy', name: 'Armenian', nativeName: 'Հայերեն', flag: '🇦🇲' },
    { code: 'az', name: 'Azerbaijani', nativeName: 'Azərbaycan', flag: '🇦🇿' },
    { code: 'eu', name: 'Basque', nativeName: 'Euskera', flag: '🏴' },
    { code: 'be', name: 'Belarusian', nativeName: 'Беларуская', flag: '🇧🇾' },
    { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇧🇩' },
    { code: 'bs', name: 'Bosnian', nativeName: 'Bosanski', flag: '🇧🇦' },
    { code: 'bg', name: 'Bulgarian', nativeName: 'Български', flag: '🇧🇬' },
    { code: 'ca', name: 'Catalan', nativeName: 'Català', flag: '🏴󠁥󠁳󠁣󠁴󠁿' },
    { code: 'ceb', name: 'Cebuano', nativeName: 'Cebuano', flag: '🇵🇭' },
    { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    { code: 'zh-tw', name: 'Chinese (Traditional)', nativeName: '繁體中文', flag: '🇹🇼' },
    { code: 'co', name: 'Corsican', nativeName: 'Corsu', flag: '🇫🇷' },
    { code: 'hr', name: 'Croatian', nativeName: 'Hrvatski', flag: '🇭🇷' },
    { code: 'cs', name: 'Czech', nativeName: 'Čeština', flag: '🇨🇿' },
    { code: 'da', name: 'Danish', nativeName: 'Dansk', flag: '🇩🇰' },
    { code: 'nl', name: 'Dutch', nativeName: 'Nederlands', flag: '🇳🇱' },
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'eo', name: 'Esperanto', nativeName: 'Esperanto', flag: '🏳️' },
    { code: 'et', name: 'Estonian', nativeName: 'Eesti', flag: '🇪🇪' },
    { code: 'fi', name: 'Finnish', nativeName: 'Suomi', flag: '🇫🇮' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'fy', name: 'Frisian', nativeName: 'Frysk', flag: '🇳🇱' },
    { code: 'gl', name: 'Galician', nativeName: 'Galego', flag: '🏴󠁥󠁳󠁧󠁡󠁿' },
    { code: 'ka', name: 'Georgian', nativeName: 'ქართული', flag: '🇬🇪' },
    { code: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪' },
    { code: 'el', name: 'Greek', nativeName: 'Ελληνικά', flag: '🇬🇷' },
    { code: 'gu', name: 'Gujarati', nativeName: 'ગુજરાતી', flag: '🇮🇳' },
    { code: 'ht', name: 'Haitian Creole', nativeName: 'Kreyòl Ayisyen', flag: '🇭🇹' },
    { code: 'ha', name: 'Hausa', nativeName: 'Hausa', flag: '🇳🇬' },
    { code: 'haw', name: 'Hawaiian', nativeName: 'ʻŌlelo Hawaiʻi', flag: '🏝️' },
    { code: 'he', name: 'Hebrew', nativeName: 'עברית', flag: '🇮🇱' },
    { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
    { code: 'hmn', name: 'Hmong', nativeName: 'Hmong', flag: '🏳️' },
    { code: 'hu', name: 'Hungarian', nativeName: 'Magyar', flag: '🇭🇺' },
    { code: 'is', name: 'Icelandic', nativeName: 'Íslenska', flag: '🇮🇸' },
    { code: 'ig', name: 'Igbo', nativeName: 'Igbo', flag: '🇳🇬' },
    { code: 'id', name: 'Indonesian', nativeName: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'ga', name: 'Irish', nativeName: 'Gaeilge', flag: '🇮🇪' },
    { code: 'it', name: 'Italian', nativeName: 'Italiano', flag: '🇮🇹' },
    { code: 'ja', name: 'Japanese', nativeName: '日本語', flag: '🇯🇵' },
    { code: 'jw', name: 'Javanese', nativeName: 'Basa Jawa', flag: '🇮🇩' },
    { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
    { code: 'kk', name: 'Kazakh', nativeName: 'Қазақ тілі', flag: '🇰🇿' },
    { code: 'km', name: 'Khmer', nativeName: 'ភាសាខ្មែរ', flag: '🇰🇭' },
    { code: 'rw', name: 'Kinyarwanda', nativeName: 'Ikinyarwanda', flag: '🇷🇼' },
    { code: 'ko', name: 'Korean', nativeName: '한국어', flag: '🇰🇷' },
    { code: 'ku', name: 'Kurdish', nativeName: 'Kurdî', flag: '🏳️' },
    { code: 'ky', name: 'Kyrgyz', nativeName: 'Кыргызча', flag: '🇰🇬' },
    { code: 'lo', name: 'Lao', nativeName: 'ລາວ', flag: '🇱🇦' },
    { code: 'lv', name: 'Latvian', nativeName: 'Latviešu', flag: '🇱🇻' },
    { code: 'lt', name: 'Lithuanian', nativeName: 'Lietuvių', flag: '🇱🇹' },
    { code: 'lb', name: 'Luxembourgish', nativeName: 'Lëtzebuergesch', flag: '🇱🇺' },
    { code: 'mk', name: 'Macedonian', nativeName: 'Македонски', flag: '🇲🇰' },
    { code: 'mg', name: 'Malagasy', nativeName: 'Malagasy', flag: '🇲🇬' },
    { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', flag: '🇲🇾' },
    { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
    { code: 'mt', name: 'Maltese', nativeName: 'Malti', flag: '🇲🇹' },
    { code: 'mi', name: 'Maori', nativeName: 'Te Reo Māori', flag: '🇳🇿' },
    { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
    { code: 'mn', name: 'Mongolian', nativeName: 'Монгол', flag: '🇲🇳' },
    { code: 'my', name: 'Myanmar (Burmese)', nativeName: 'မြန်မာ', flag: '🇲🇲' },
    { code: 'ne', name: 'Nepali', nativeName: 'नेपाली', flag: '🇳🇵' },
    { code: 'no', name: 'Norwegian', nativeName: 'Norsk', flag: '🇳🇴' },
    { code: 'ny', name: 'Nyanja (Chichewa)', nativeName: 'ChiCheŵa', flag: '🇲🇼' },
    { code: 'or', name: 'Odia (Oriya)', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
    { code: 'ps', name: 'Pashto', nativeName: 'پښتو', flag: '🇦🇫' },
    { code: 'fa', name: 'Persian', nativeName: 'فارسی', flag: '🇮🇷' },
    { code: 'pl', name: 'Polish', nativeName: 'Polski', flag: '🇵🇱' },
    { code: 'pt', name: 'Portuguese', nativeName: 'Português', flag: '🇵🇹' },
    { code: 'pa', name: 'Punjabi', nativeName: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
    { code: 'ro', name: 'Romanian', nativeName: 'Română', flag: '🇷🇴' },
    { code: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺' },
    { code: 'sm', name: 'Samoan', nativeName: 'Gagana Sāmoa', flag: '🇼🇸' },
    { code: 'gd', name: 'Scots Gaelic', nativeName: 'Gàidhlig', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    { code: 'sr', name: 'Serbian', nativeName: 'Српски', flag: '🇷🇸' },
    { code: 'st', name: 'Sesotho', nativeName: 'Sesotho', flag: '🇱🇸' },
    { code: 'sn', name: 'Shona', nativeName: 'ChiShona', flag: '🇿🇼' },
    { code: 'sd', name: 'Sindhi', nativeName: 'سنڌي', flag: '🇵🇰' },
    { code: 'si', name: 'Sinhala', nativeName: 'සිංහල', flag: '🇱🇰' },
    { code: 'sk', name: 'Slovak', nativeName: 'Slovenčina', flag: '🇸🇰' },
    { code: 'sl', name: 'Slovenian', nativeName: 'Slovenščina', flag: '🇸🇮' },
    { code: 'so', name: 'Somali', nativeName: 'Af Soomaali', flag: '🇸🇴' },
    { code: 'es', name: 'Spanish', nativeName: 'Español', flag: '🇪🇸' },
    { code: 'su', name: 'Sundanese', nativeName: 'Basa Sunda', flag: '🇮🇩' },
    { code: 'sw', name: 'Swahili', nativeName: 'Kiswahili', flag: '🇰🇪' },
    { code: 'sv', name: 'Swedish', nativeName: 'Svenska', flag: '🇸🇪' },
    { code: 'tl', name: 'Tagalog', nativeName: 'Tagalog', flag: '🇵🇭' },
    { code: 'tg', name: 'Tajik', nativeName: 'Тоҷикӣ', flag: '🇹🇯' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
    { code: 'tt', name: 'Tatar', nativeName: 'Татарча', flag: '🇷🇺' },
    { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
    { code: 'th', name: 'Thai', nativeName: 'ไทย', flag: '🇹🇭' },
    { code: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷' },
    { code: 'tk', name: 'Turkmen', nativeName: 'Türkmen', flag: '🇹🇲' },
    { code: 'uk', name: 'Ukrainian', nativeName: 'Українська', flag: '🇺🇦' },
    { code: 'ur', name: 'Urdu', nativeName: 'اردو', flag: '🇵🇰' },
    { code: 'ug', name: 'Uyghur', nativeName: 'ئۇيغۇرچە', flag: '🇨🇳' },
    { code: 'uz', name: 'Uzbek', nativeName: 'Oʻzbekcha', flag: '🇺🇿' },
    { code: 'vi', name: 'Vietnamese', nativeName: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'cy', name: 'Welsh', nativeName: 'Cymraeg', flag: '🏴󠁧󠁢󠁷󠁬󠁳󠁿' },
    { code: 'xh', name: 'Xhosa', nativeName: 'isiXhosa', flag: '🇿🇦' },
    { code: 'yi', name: 'Yiddish', nativeName: 'ייִדיש', flag: '🏳️' },
    { code: 'yo', name: 'Yoruba', nativeName: 'Yorùbá', flag: '🇳🇬' },
    { code: 'zu', name: 'Zulu', nativeName: 'isiZulu', flag: '🇿🇦' }
  ];

  // Filter languages based on search
  const filteredLanguages = languages.filter(lang =>
    lang.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lang.nativeName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lang.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Clean text for translation
  const cleanTextForTranslation = (text: string): string => {
    if (!text) return '';
    return text
      .replace(/<[^>]*>/g, '') // Remove HTML tags
      .replace(/&nbsp;/g, ' ') // Replace non-breaking spaces
      .replace(/&amp;/g, '&') // Replace HTML entities
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/\s+/g, ' ') // Replace multiple spaces
      .trim();
  };

  // Multiple free translation services
  const translateWithFreeServices = async (text: string, targetLang: string): Promise<string> => {
    const cleanText = cleanTextForTranslation(text);
    if (!cleanText) throw new Error('No text to translate');

    // Check cache first
    const cacheKey = `${cleanText}_${targetLang}`;
    if (translationCache[cacheKey]) {
      return translationCache[cacheKey];
    }

    // Google Translate Web API (Free)
    try {
      const encodedText = encodeURIComponent(cleanText);
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodedText}`;
      const response = await fetch(url);
      if (response.ok) {
        const data = await response.json();
        if (data && data[0] && Array.isArray(data[0])) {
          const translatedText = data[0]
            .map((item: any[]) => item[0])
            .filter((text: string) => text)
            .join(' ');
          if (translatedText) {
            setTranslationService('Google Translate (Free)');
            setTranslationCache(prev => ({ ...prev, [cacheKey]: translatedText }));
            return translatedText;
          }
        }
      }
    } catch (error) {}
    throw new Error('Translation failed.');
  };

  // Simple word/phrase translation for common terms
  const simpleWordTranslation = async (text: string, targetLang: string): Promise<string | null> => {
    const commonTranslations: { [key: string]: { [key: string]: string } } = {
      'hello': {
        'es': 'hola', 'fr': 'bonjour', 'de': 'hallo', 'it': 'ciao', 'pt': 'olá',
        'hi': 'नमस्ते', 'zh': '你好', 'ja': 'こんにちは', 'ko': '안녕하세요', 'ar': 'مرحبا'
      },
      'thank you': {
        'es': 'gracias', 'fr': 'merci', 'de': 'danke', 'it': 'grazie', 'pt': 'obrigado',
        'hi': 'धन्यवाद', 'zh': '谢谢', 'ja': 'ありがとう', 'ko': '감사합니다', 'ar': 'شكرا'
      },
      'yes': {
        'es': 'sí', 'fr': 'oui', 'de': 'ja', 'it': 'sì', 'pt': 'sim',
        'hi': 'हाँ', 'zh': '是', 'ja': 'はい', 'ko': '네', 'ar': 'نعم'
      },
      'no': {
        'es': 'no', 'fr': 'non', 'de': 'nein', 'it': 'no', 'pt': 'não',
        'hi': 'नहीं', 'zh': '不', 'ja': 'いいえ', 'ko': '아니오', 'ar': 'لا'
      }
    };

    const lowerText = text.toLowerCase().trim();
    if (commonTranslations[lowerText] && commonTranslations[lowerText][targetLang]) {
      return commonTranslations[lowerText][targetLang];
    }

    return null;
  };

  // Pre-clean BEFORE translation
  function preCleanMarkdownForTranslate(text: string): string {
    if (!text) return '';
    let s = text.replace(/\r\n?/g, '\n').trim();

    // 1) Remove leading/trailing asterisks at line start/end
    s = s.replace(/^\s*[\*\-]+\s*/gm, ''); // leading * or - bullets
    s = s.replace(/\s*[\*\-]+\s*$/gm, ''); // trailing * or -

    // 2) Remove bold/italic markdown inside the line
    s = s.replace(/(\*\*|__|\*|_)/g, '');

    // 3) Normalize bullets: lines that start with '-' or '*' -> '- '
    s = s.replace(/^\s*-\s*/gm, '- ');

    // 4) Ensure space after periods before capital letters
    s = s.replace(/([^\s])\.(?=[A-ZÀ-ÖØ-Ý])/g, '$1. ');

    // 5) Collapse multiple blank lines to max 2
    s = s.replace(/\n{3,}/g, '\n\n');

    return s.trim();
  }



  function cleanMarkdownFromTranslate(text: string): string {
    if (!text) return '';
    let s = text.replace(/\r\n?/g, '\n').trim();

    // 1) Ensure headings start on a new line and have a blank line before
    s = s.replace(/\s*##\s*/g, '\n\n## ');

    // 2) Ensure blank line after headings and collapse 3+ newlines
    s = s.replace(/(^|\n)(#{1,6}\s*[^\n]+)(?!\n)/g, '$1$2\n')
      .replace(/\n{3,}/g, '\n\n');

    // 3) Normalize bullets: any "*", " - *", "-*" -> "- "
    s = s.replace(/(^|\n)\s*[\*\-]\s*(?=\S)/g, '\n- ');

    // 4) Fix mashed bullets after periods, e.g., ". * " -> ".\n- "
    s = s.replace(/(\.)(\s*[\*\-]+)/g, '$1\n-');

    // 5) Convert triple stars "***" used as fake headings -> proper heading
    s = s.replace(/(^|\n)\*{3}\s*([^\n*][^\n]*?)\s*\*{3}\s*(?=\n|$)/g, '\n\n## $2\n\n');

    // 6) Collapse long runs of stars (**** -> **)
    s = s.replace(/\*{4,}/g, '**');

    // 7) Add space after period if next char is uppercase (fix "Java.Funksionet")
    s = s.replace(/([^\s])\.(?=[A-ZÀ-ÖØ-Ý])/g, '$1. ');

    // 8) Bulletize lines with "Label: value" or multiple pairs in one line
    s = s.split('\n').map(line => {
      if (/^\s*(#{1,6}|```)/.test(line) || !line.trim()) return line;

      // Split multiple Label: value pairs in one line
      const parts = line.split(/(?<=\.)\s+(?=[A-ZÀ-ÖØ-Ý][^:\n]+:\s)/);
      if (parts.length > 1) {
        return parts.map(chunk => {
          const m = chunk.match(/^\s*([^:\n]+):\s*(.*)$/);
          return m ? `- **${m[1].trim()}:** ${m[2].trim()}` : chunk.trim();
        }).join('\n');
      }

      // Single Label: value -> bold the label
      const m = line.match(/^\s*([^:\n]+):\s*(.*)$/);
      if (m) return `- **${m[1].trim()}:** ${m[2].trim()}`;

      return line;
    }).join('\n');

    // 9) Wrap ASCII JDK/JRE/JVM diagram as code
    s = s.replace(/Jdk\s*\|\s*\+-\s*JRE\s*\|\s*\+-\s*jvm/gi, m => `\n\`\`\`\n${m}\n\`\`\`\n`);

    // 10) Remove stray backticks
    s = s.replace(/(^|[^`])`([^`]|$)/g, '$1$2');

    // 11) Final tidy: remove extra spaces, collapse 3+ newlines to 2
    s = s.replace(/[ \t]+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim();

    return s;
  }


  // Handle translation
  // const handleTranslate = useCallback(async (targetLanguage: string) => {
  //   if (!content || !targetLanguage || targetLanguage === 'auto') return;

  //   setIsTranslating(true);
  //   setError(null);
  //   onTranslationStart?.();

  //   try {
  //     const contentArray: ContentSection[] = typeof content === 'string'
  //       ? [{ Content_Heading_Id: null, Content_Heading: '', Content: content }]
  //       : content;

  //     const translatedSections: ContentSection[] = [];

  //     for (const section of contentArray) {
  //       const headingForTranslation = preCleanMarkdownForTranslate(section.Content_Heading);
  //       const contentForTranslation = preCleanMarkdownForTranslate(section.Content);

  //       const translatedHeading = headingForTranslation
  //         ? await translateWithFreeServices(headingForTranslation, targetLanguage)
  //         : '';

  //       const translatedText = contentForTranslation
  //         ? await translateWithFreeServices(contentForTranslation, targetLanguage)
  //         : '';

  //       translatedSections.push({
  //         ...section,
  //         Content_Heading: cleanMarkdownFromTranslate(translatedHeading),
  //         Content: cleanMarkdownFromTranslate(translatedText),
  //       });
  //     }

  //     if (typeof content === 'string') {
  //       const translatedString = translatedSections.map(s => s.Content).join('\n');
  //       onTranslatedContent?.(translatedString, targetLanguage);
  //     } else {
  //       onTranslatedContent?.(translatedSections, targetLanguage);
  //     }

  //     setTranslatedContent(translatedSections);
  //     setSelectedLanguage(targetLanguage);
  //     setIsOpen(false);

  //   } catch (err) {
  //     const errorMessage = err instanceof Error ? err.message : 'Translation failed';
  //     setError(errorMessage);
  //     console.error('Translation error:', err);
  //   } finally {
  //     setIsTranslating(false);
  //     onTranslationEnd?.();
  //   }
  // }, [content, onTranslatedContent, onTranslationStart, onTranslationEnd]);
  const handleTranslate = async (targetLang: string,tagetlangName:string) => {
    setIsTranslating(true);
    setError(null);
    setSelectedLanguage(targetLang);
    try {
      if (typeof content === 'string') {
        const translated = await translateWithFreeServices(content, targetLang);
        onTranslated(translated, tagetlangName);
      } else if (Array.isArray(content)) {
        const translatedArr: string[] = [];
        for (const item of content) {
          translatedArr.push(await translateWithFreeServices(item, targetLang));
        }
        onTranslated(translatedArr, tagetlangName);
      }
      setIsOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Translation failed');
    } finally {
      setIsTranslating(false);
    }
  };


  // Reset translation
  const resetTranslation = () => {
    setSelectedLanguage('en');
    setError(null);
    if (typeof content === 'string') {
      onTranslated(content, 'en');
    } else if (Array.isArray(content)) {
      onTranslated(content, 'en');
    }
  };

  return (
    <div className={`google-translate ${className || ''}`}>
      <button
        className="translate-trigger-btn"
        onClick={() => setIsOpen(!isOpen)}
        title="Translate content"
        disabled={!content}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 8l6 6" />
          <path d="M4 14l6-6 2-3" />
          <path d="M2 5h12" />
          <path d="M7 2h1" />
          <path d="M22 22l-5-10-5 10" />
          <path d="M14 18h6" />
        </svg>
        <span className="translate-label">Translate</span>
      </button>
      {isOpen && ReactDOM.createPortal(
        <div className="translate-panel">
          <div className="translate-header">
            <h4>Translate Content</h4>
            <button
              className="close-translate-btn"
              onClick={() => setIsOpen(false)}
              title="Close translator"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
          <div className="translate-content">
            <div className="language-search">
              <input
                type="text"
                placeholder="Search languages..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="language-search-input"
              />
            </div>
            <div className="languages-grid">
              {filteredLanguages
                .filter(lang => lang.code !== 'auto')
                .slice(0, 20)
                .map(lang => (
                  <button
                    key={lang.code}
                    className={`language-btn ${selectedLanguage === lang.code ? 'active' : ''}`}
                    onClick={() => handleTranslate(lang.code,lang.name)}
                    disabled={isTranslating}
                  >
                    <span className="language-flag">{lang.flag}</span>
                    <div className="language-info">
                      <span className="language-name">{lang.name}</span>
                      <span className="language-native">{lang.nativeName}</span>
                    </div>
                  </button>
                ))}
            </div>
            {searchTerm === '' && filteredLanguages.length > 20 && (
              <div className="show-more-languages">
                <span>Search to find more languages...</span>
              </div>
            )}
            {isTranslating && (
              <div className="translation-loading">
                <div className="translation-spinner" />
                <span>Translating...</span>
              </div>
            )}
            {translationService && !isTranslating && (
              <div className="translation-service-info">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="16" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <span>Powered by: <strong>{translationService}</strong></span>
                {translationService.includes('Free') && (
                  <span className="free-badge">FREE</span>
                )}
              </div>
            )}
            {error && (
              <div className="translation-error">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="12" />
                  <line x1="12" y1="16" x2="12.01" y2="16" />
                </svg>
                <span>{error}</span>
                <button onClick={() => setError(null)} className="dismiss-error">×</button>
              </div>
            )}
            <div className="translation-actions">
              <button
                className="reset-translation-btn"
                onClick={resetTranslation}
                title="Reset to original"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
                Reset to Original
              </button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};

export default GoogleTranslate;
