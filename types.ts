
export enum AppState {
  UPLOAD,
  LANGUAGE_SELECTION,
  TRANSCRIBING,
  TRANSCRIPTION_RESULT,
  SUMMARIZING,
  SUMMARY_RESULT,
  ERROR,
}

export type Language = 'Arabic' | 'English';
