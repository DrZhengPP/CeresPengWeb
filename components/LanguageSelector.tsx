'use client';

import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LANGUAGE_OPTIONS, type Language } from '@/locales/translations';
import { US, ID, MY, TH } from 'country-flag-icons/react/3x2';

const FLAG_COMPONENTS: Record<string, typeof US> = { US, ID, MY, TH };

export default function LanguageSelector() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LANGUAGE_OPTIONS.find((l) => l.code === language)!;
  const CurrentFlag = FLAG_COMPONENTS[current.countryCode];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code: Language) => {
    setLanguage(code);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen((o) => !o)}
        className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded-md text-sm font-medium transition-colors border border-gray-600"
        aria-label="Select language"
      >
        <CurrentFlag className="w-5 h-auto rounded-sm" />
        <span>{current.label}</span>
        <svg
          className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <ul className="absolute right-0 mt-1 bg-gray-700 border border-gray-600 rounded-md shadow-lg z-50 min-w-[190px]">
          {LANGUAGE_OPTIONS.map((opt) => {
            const FlagIcon = FLAG_COMPONENTS[opt.countryCode];
            return (
              <li key={opt.code}>
                <button
                  onClick={() => handleSelect(opt.code)}
                  className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-white hover:bg-gray-600 transition-colors ${
                    opt.code === language ? 'bg-blue-600 hover:bg-blue-500' : ''
                  }`}
                >
                  <FlagIcon className="w-5 h-auto rounded-sm flex-shrink-0" />
                  <span>{opt.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
