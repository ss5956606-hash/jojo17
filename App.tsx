
import React, { useState, useCallback } from 'react';
import { AppState, Language } from './types';
import UploadScreen from './components/UploadScreen';
import LanguageSelectionScreen from './components/LanguageSelectionScreen';
import TranscriptionScreen from './components/TranscriptionScreen';
import SummaryScreen from './components/SummaryScreen';
import Spinner from './components/Spinner';
import { transcribeContent, summarizeText } from './services/geminiService';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [transcription, setTranscription] = useState<string>('');
  const [summary, setSummary] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const resetApp = useCallback(() => {
    setAppState(AppState.UPLOAD);
    setUploadedFile(null);
    setSelectedLanguage(null);
    setTranscription('');
    setSummary('');
    setErrorMessage('');
  }, []);

  const handleFileSelect = (file: File) => {
    setUploadedFile(file);
    setAppState(AppState.LANGUAGE_SELECTION);
  };

  const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        const mimeType = result.split(';')[0].split(':')[1];
        const base64 = result.split(',')[1];
        if (base64) {
          resolve({ base64, mimeType });
        } else {
          reject(new Error("Failed to read file as base64."));
        }
      };
      reader.onerror = (error) => reject(error);
    });
  };

  const runTranscription = async (language: Language) => {
    if (!uploadedFile) return;
    
    setAppState(AppState.TRANSCRIBING);
    setSelectedLanguage(language);

    try {
      const { base64, mimeType } = await fileToBase64(uploadedFile);
      const result = await transcribeContent(base64, mimeType, language);
      setTranscription(result);
      setAppState(AppState.TRANSCRIPTION_RESULT);
    } catch (error) {
      console.error("Transcription failed:", error);
      setErrorMessage(error instanceof Error ? error.message : "An unknown error occurred during transcription.");
      setAppState(AppState.ERROR);
    }
  };

  const runSummary = async () => {
    if (!transcription || !selectedLanguage) return;
    
    setAppState(AppState.SUMMARIZING);

    try {
      const result = await summarizeText(transcription, selectedLanguage);
      setSummary(result);
      setAppState(AppState.SUMMARY_RESULT);
    } catch (error) {
      console.error("Summarization failed:", error);
      setErrorMessage(error instanceof Error ? error.message : "An unknown error occurred during summarization.");
      setAppState(AppState.ERROR);
    }
  };

  const renderContent = () => {
    switch (appState) {
      case AppState.UPLOAD:
        return <UploadScreen onFileSelect={handleFileSelect} />;
      case AppState.LANGUAGE_SELECTION:
        return <LanguageSelectionScreen file={uploadedFile} onLanguageSelect={runTranscription} />;
      case AppState.TRANSCRIBING:
        return <Spinner text="Transcribing your file..." />;
      case AppState.TRANSCRIPTION_RESULT:
        return (
          <TranscriptionScreen
            transcription={transcription}
            onSummarize={runSummary}
            onReset={resetApp}
          />
        );
      case AppState.SUMMARIZING:
        return <Spinner text="Generating summary..." />;
      case AppState.SUMMARY_RESULT:
        return (
          <SummaryScreen
            summary={summary}
            onBack={() => setAppState(AppState.TRANSCRIPTION_RESULT)}
            onReset={resetApp}
          />
        );

      case AppState.ERROR:
        return (
            <div className="text-center text-white bg-red-500/50 p-8 rounded-2xl shadow-lg flex flex-col items-center gap-4">
                <h2 className="text-2xl font-bold text-red-200">An Error Occurred</h2>
                <p className="text-red-100">{errorMessage}</p>
                <button
                    onClick={resetApp}
                    className="mt-4 bg-white/20 hover:bg-white/30 text-white font-bold py-2 px-6 rounded-full transition-all duration-300"
                >
                    Try Again
                </button>
            </div>
        );
      default:
        return <UploadScreen onFileSelect={handleFileSelect} />;
    }
  };

  return (
    <main className="bg-gradient-to-br from-indigo-900 to-pink-700 min-h-screen w-full flex flex-col items-center justify-center p-4 text-white font-sans overflow-hidden">
      <div className="w-full max-w-md mx-auto">
        {renderContent()}
      </div>
    </main>
  );
};

export default App;
