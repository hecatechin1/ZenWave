
export enum BrainwaveType {
  DELTA = 'Delta',
  THETA = 'Theta',
  ALPHA = 'Alpha',
  BETA = 'Beta',
  GAMMA = 'Gamma'
}

export interface BrainwaveProfile {
  type: BrainwaveType;
  frequency: number; // The target brainwave frequency
  baseFrequency: number; // The carrier frequency
  description: string;
  benefits: string[];
  color: string;
}

export interface AmbientSound {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}
