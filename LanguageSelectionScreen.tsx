
import React from 'react';
import { Language } from '../types';

interface LanguageSelectionScreenProps {
  file: File | null;
  onLanguageSelect: (language: Language) => void;
}

const LanguageIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-300 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5h12M9 3v2m4.03 7.903l-4.242 4.242M9.09 9.092a4.5 4.5 0 106.364 6.364L18 18m-6.91-8.908a4.5 4.5 0 010 6.364l-1.768 1.768" />
    </svg>
);


const LanguageSelectionScreen: React.FC<LanguageSelectionScreenProps> = ({ file, onLanguageSelect }) => {
  return (
    <div className="text-center p-8 bg-black/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/10 animate-fade-in">
      <LanguageIcon />
      <h2 className="text-2xl font-bold text-purple-300 mb-2">Select Language</h2>
      <p className="text-purple-100/80 mb-6">Choose the language of the uploaded file:</p>
      
      {file && <p className="mb-8 text-sm bg-purple-500/20 text-purple-200 py-2 px-4 rounded-full truncate">{file.name}</p>}

      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={() => onLanguageSelect('Arabic')}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-transform transform hover:scale-105"
          dir="rtl"
        >
          العربية (Arabic)
        </button>
        <button
          onClick={() => onLanguageSelect('English')}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-transform transform hover:scale-105"
        >
          English
        </button>
      </div>
    </div>
  );
};

export default LanguageSelectionScreen;
