
import React from 'react';

interface SpinnerProps {
  text: string;
}

const Spinner: React.FC<SpinnerProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-6 p-8 bg-black/20 backdrop-blur-md rounded-2xl shadow-lg">
      <div className="w-16 h-16 border-4 border-t-purple-400 border-r-purple-400 border-b-transparent border-l-transparent rounded-full animate-spin"></div>
      <p className="text-lg text-purple-200 font-semibold">{text}</p>
    </div>
  );
};

export default Spinner;
