export interface QuestionOption {
  text: string;
  value: string;
}

export interface Question {
  id: number;
  text: string;
  options: [QuestionOption, QuestionOption];
  phase: 'cute' | 'connection' | 'safety' | 'need' | 'peak';
}

export type AppStage = 'start' | 'intro' | 'prank' | 'questions' | 'finale';
