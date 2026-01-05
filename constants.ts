
import { BrainwaveType, BrainwaveProfile, AmbientSound } from './types';

export const BRAINWAVE_PROFILES: Record<BrainwaveType, BrainwaveProfile> = {
  [BrainwaveType.DELTA]: {
    type: BrainwaveType.DELTA,
    frequency: 2.5,
    baseFrequency: 100,
    description: "Deep, dreamless sleep and regeneration.",
    benefits: ["Healing", "Immune recovery", "Deep rest"],
    color: "from-blue-900 to-indigo-950"
  },
  [BrainwaveType.THETA]: {
    type: BrainwaveType.THETA,
    frequency: 6,
    baseFrequency: 150,
    description: "Deep meditation, creativity, and REM sleep.",
    benefits: ["Intuition", "Memory", "Stress reduction"],
    color: "from-indigo-800 to-purple-900"
  },
  [BrainwaveType.ALPHA]: {
    type: BrainwaveType.ALPHA,
    frequency: 10,
    baseFrequency: 200,
    description: "Relaxed focus, light meditation, and flow state.",
    benefits: ["Calmness", "Learning", "Anxiety relief"],
    color: "from-teal-800 to-emerald-900"
  },
  [BrainwaveType.BETA]: {
    type: BrainwaveType.BETA,
    frequency: 20,
    baseFrequency: 250,
    description: "Alertness, active thinking, and concentration.",
    benefits: ["Cognitive speed", "Logic", "Problem solving"],
    color: "from-orange-800 to-red-900"
  },
  [BrainwaveType.GAMMA]: {
    type: BrainwaveType.GAMMA,
    frequency: 40,
    baseFrequency: 300,
    description: "Peak mental performance and high-level information processing.",
    benefits: ["Focus", "Expanded consciousness", "Clarity"],
    color: "from-fuchsia-800 to-pink-900"
  }
};

export const AMBIENT_SOUNDS: AmbientSound[] = [
  { id: 'rain', name: 'Rainfall', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', icon: '🌧️' },
  { id: 'forest', name: 'Deep Forest', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', icon: '🌲' },
  { id: 'ocean', name: 'Ocean Waves', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', icon: '🌊' },
];
