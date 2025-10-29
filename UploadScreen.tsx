
import React, { useRef } from 'react';

interface UploadScreenProps {
  onFileSelect: (file: File) => void;
}

const UploadIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-purple-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
  </svg>
);

const UploadScreen: React.FC<UploadScreenProps> = ({ onFileSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="text-center p-8 bg-black/20 backdrop-blur-md rounded-2xl shadow-lg border border-white/10 flex flex-col items-center animate-fade-in">
      <h1 className="text-5xl font-bold text-purple-300 mb-2 tracking-wider">Tafreegh</h1>
      <p className="text-purple-100/80 mb-8">Transcribe & Summarize with Ease</p>
      
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*,audio/*"
      />

      <button
        onClick={handleClick}
        className="w-full flex flex-col items-center justify-center p-10 border-2 border-dashed border-purple-300/50 rounded-xl cursor-pointer hover:bg-purple-500/10 transition-colors duration-300"
      >
        <UploadIcon />
        <p className="text-purple-200 font-semibold">Upload Image or Audio</p>
        <p className="text-xs text-purple-200/60 mt-1">Tap here to select a file</p>
      </button>
    </div>
  );
};

export default UploadScreen;
