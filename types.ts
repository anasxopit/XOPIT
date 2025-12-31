
export interface AudioAnalysis {
  analysis: {
    bpm: number;
    key: string;
    vibe: string;
    instrumentation: string;
  };
  production_strategy: {
    drum_kit_suggestion: string;
    mix_tip: string;
  };
  final_beat_prompt: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
