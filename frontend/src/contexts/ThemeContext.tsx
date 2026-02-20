import React, { createContext, useContext, useEffect, useState } from 'react';

interface ThemeSettings {
  theme: 'light' | 'dark' | 'auto';
  fontSize: 'small' | 'medium' | 'large' | 'extra-large';
  fontFamily: 'inter' | 'roboto' | 'open-sans' | 'lato' | 'poppins' | 'system';
  primaryColor: 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'teal' | 'pink' | 'indigo';
  accentColor: 'blue' | 'purple' | 'green' | 'orange' | 'red' | 'teal' | 'pink' | 'indigo';
  borderRadius: 'none' | 'small' | 'medium' | 'large' | 'full';
  density: 'compact' | 'comfortable' | 'spacious';
  animations: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  colorBlindMode: 'none' | 'deuteranopia' | 'protanopia' | 'tritanopia';
}

interface ThemeContextType {
  settings: ThemeSettings;
  updateTheme: (key: keyof ThemeSettings, value: any) => void;
  resetTheme: () => void;
}

const defaultTheme: ThemeSettings = {
  theme: 'auto',
  fontSize: 'medium',
  fontFamily: 'inter',
  primaryColor: 'blue',
  accentColor: 'purple',
  borderRadius: 'medium',
  density: 'comfortable',
  animations: true,
  reducedMotion: false,
  highContrast: false,
  colorBlindMode: 'none',
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [settings, setSettings] = useState<ThemeSettings>(() => {
    // Load from localStorage or use defaults
    const saved = localStorage.getItem('themeSettings');
    if (saved) {
      try {
        return { ...defaultTheme, ...JSON.parse(saved) };
      } catch (error) {
        console.error('Error parsing theme settings:', error);
      }
    }
    return defaultTheme;
  });

  // Save to localStorage whenever settings change
  useEffect(() => {
    localStorage.setItem('themeSettings', JSON.stringify(settings));
  }, [settings]);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;

    // Theme (light/dark/auto)
    let actualTheme = settings.theme;
    if (settings.theme === 'auto') {
      actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    root.classList.remove('light', 'dark');
    root.classList.add(actualTheme);

    // Font family
    const fontFamilyMap = {
      inter: '"Inter", sans-serif',
      roboto: '"Roboto", sans-serif',
      'open-sans': '"Open Sans", sans-serif',
      lato: '"Lato", sans-serif',
      poppins: '"Poppins", sans-serif',
      system: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    };
    root.style.setProperty('--font-family', fontFamilyMap[settings.fontFamily]);

    // Font size
    const fontSizeMap = {
      small: '12px',
      medium: '14px',
      large: '16px',
      'extra-large': '18px',
    };
    root.style.setProperty('--font-size-base', fontSizeMap[settings.fontSize]);

    // Primary color
    const primaryColorMap = {
      blue: '220 87% 55%',
      purple: '258 90% 66%',
      green: '142 76% 36%',
      orange: '25 95% 53%',
      red: '0 84% 60%',
      teal: '173 80% 40%',
      pink: '330 81% 60%',
      indigo: '239 84% 67%',
    };
    root.style.setProperty('--primary', primaryColorMap[settings.primaryColor]);

    // Accent color
    root.style.setProperty('--accent', primaryColorMap[settings.accentColor]);

    // Update gradient variables with current theme colors
    root.style.setProperty(
      '--gradient-primary',
      `linear-gradient(135deg, hsl(${primaryColorMap[settings.primaryColor]}) 0%, hsl(${primaryColorMap[settings.accentColor]}) 100%)`,
    );

    // Border radius
    const borderRadiusMap = {
      none: '0px',
      small: '2px',
      medium: '6px',
      large: '12px',
      full: '9999px',
    };
    root.style.setProperty('--radius', borderRadiusMap[settings.borderRadius]);

    // Density (spacing)
    const densityMap = {
      compact: {
        '--spacing-xs': '0.125rem',
        '--spacing-sm': '0.25rem',
        '--spacing-md': '0.5rem',
        '--spacing-lg': '0.75rem',
        '--spacing-xl': '1rem',
      },
      comfortable: {
        '--spacing-xs': '0.25rem',
        '--spacing-sm': '0.5rem',
        '--spacing-md': '1rem',
        '--spacing-lg': '1.5rem',
        '--spacing-xl': '2rem',
      },
      spacious: {
        '--spacing-xs': '0.5rem',
        '--spacing-sm': '0.75rem',
        '--spacing-md': '1.5rem',
        '--spacing-lg': '2rem',
        '--spacing-xl': '3rem',
      },
    };

    Object.entries(densityMap[settings.density]).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });

    // Animations and motion
    root.style.setProperty(
      '--animation-duration',
      settings.animations && !settings.reducedMotion ? '200ms' : '0ms',
    );
    root.classList.toggle('reduced-motion', settings.reducedMotion);

    // High contrast
    root.classList.toggle('high-contrast', settings.highContrast);

    // Color blind mode
    root.classList.remove('deuteranopia', 'protanopia', 'tritanopia');
    if (settings.colorBlindMode !== 'none') {
      root.classList.add(settings.colorBlindMode);
    }
  }, [settings]);

  // Listen for system theme changes when in auto mode
  useEffect(() => {
    if (settings.theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = () => {
        const root = document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(mediaQuery.matches ? 'dark' : 'light');
      };

      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
  }, [settings.theme]);

  const updateTheme = (key: keyof ThemeSettings, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const resetTheme = () => {
    setSettings(defaultTheme);
    localStorage.removeItem('themeSettings');
  };

  const value = {
    settings,
    updateTheme,
    resetTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
