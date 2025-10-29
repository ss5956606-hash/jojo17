
import React, { useState } from 'react';

interface TranscriptionScreenProps {
  transcription: string;
  onSummarize: () => void;
  onReset: () => void;
}

const CopyIcon: React.FC<{isCopied: boolean}> = ({ isCopied }) => (
  isCopied ? 
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg> :
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
  </svg>
);


const TranscriptionScreen: React.FC<TranscriptionScreenProps> = ({ transcription, onSummarize, onReset }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(transcription);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const isRtl = /[\\u0600-\\u06FF]/.test(transcription.substring(0, 100));


  return (
    <div className="w-full p-6 bg-black/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/10 animate-fade-in">
      <h2 className="text-2xl font-bold text-purple-300 mb-4">Transcription Result</h2>
      
      <textarea
        value={transcription}
        readOnly
        dir={isRtl ? 'rtl' : 'ltr'}
        className="w-full h-48 p-4 bg-purple-900/30 text-purple-100 rounded-lg border border-purple-400/30 focus:ring-2 focus:ring-purple-400 focus:outline-none resize-none"
      />

      <button 
        onClick={handleCopy}
        className="mt-4 w-full flex items-center justify-center bg-white/10 hover:bg-white/20 text-purple-200 font-semibold py-2 px-4 rounded-lg transition-colors duration-300"
      >
        <CopyIcon isCopied={isCopied} />
        {isCopied ? 'Copied!' : 'Copy Text'}
      </button>

      <div className="mt-6 flex flex-col sm:flex-row gap-4">
        <button
          onClick={onReset}
          className="w-full bg-transparent border border-purple-300/50 hover:bg-purple-500/10 text-purple-200 font-bold py-3 px-4 rounded-xl transition-colors"
        >
          Start Over
        </button>
        <button
          onClick={onSummarize}
          className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold py-3 px-4 rounded-xl shadow-lg transition-transform transform hover:scale-105"
        >
          Get Summary
        </button>
      </div>
    </div>
  );
};

export default TranscriptionScreen;
