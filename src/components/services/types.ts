export type PracticeKey = 'engineering' | 'ai' | 'growth' | 'consulting';

export interface PracticeOption {
  key: PracticeKey;
  title: string;
  description: string;
  startWith: string;
  recommendation: string;
  cardId: string;
}
