export interface Message {
  role: 'user' | 'assistant';
  content: string | React.ReactNode;
  recommendations?: Recommendation[];
}

export interface Goal {
  id: number;
  text: string;
  completed: boolean;
}

export interface MoodEntry {
  date: string;
  mood: string;
  level: number;
}

export interface Recommendation {
  title: string;
  description?: string;
  steps?: string[];
  link: string;
  type: 'article' | 'exercise' | 'support_group';
}

export interface RelaxationExercise {
  id: string;
  title: string;
  description: string;
  imageId: string;
}
