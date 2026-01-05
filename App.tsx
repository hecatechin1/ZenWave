
import React, { useState, useEffect } from 'react';
import { BrainwaveType } from './types';
import { BRAINWAVE_PROFILES, AMBIENT_SOUNDS } from './constants';
import AudioEngine from './components/AudioEngine';
import Visualizer from './components/Visualizer';
import ZenGuide from './components/ZenGuide';

const App: React.FC = () => {
  const [currentProfile, setCurrentProfile] = useState<BrainwaveType | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isPwaInstalled, setIsPwaInstalled] = useState(false);

  // Check for PWA install state
  useEffect(() => {
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
    if (isStandalone) setIsPwaInstalled(true);
  }, []);

  const togglePlayback = () => {
    if (!currentProfile && !isPlaying) {
      setCurrentProfile(BrainwaveType.ALPHA);
    }
    setIsPlaying(!isPlaying);
  };

  const handleProfileSelect = (type: BrainwaveType) => {
    setCurrentProfile(type);
    if (!isPlaying) setIsPlaying(true);
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-start py-8 px-4 md:px-8 bg-[#0a0a0a] text-white">
      {/* Audio Logic */}
      <AudioEngine 
        currentProfile={currentProfile} 
        isPlaying={isPlaying} 
        masterVolume={volume} 
      />

      {/* Background Decorative Elements */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[120px] rounded-full pointer-events-none animate-pulse-slow" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 blur-[120px] rounded-full pointer-events-none animate-pulse-slow" />

      {/* Header */}
      <header className="w-full max-w-6xl flex justify-between items-center mb-12 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zM12 15c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">ZenWave</h1>
        </div>
        
        <div className="flex items-center gap-4">
          {!isPwaInstalled && (
            <button className="hidden md:flex glass px-4 py-2 rounded-full text-xs font-semibold hover:bg-white/10 transition-all border border-white/5 uppercase tracking-wider">
              Install App
            </button>
          )}
          <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center overflow-hidden glass">
            <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Zen" alt="User" className="w-8 h-8 opacity-80" />
          </div>
        </div>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
        
        {/* Left Column: Audio Controls & Selection */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Main Visualizer Area */}
          <section className="glass rounded-[2rem] p-8 relative overflow-hidden group">
            <div className={`absolute inset-0 opacity-10 transition-all duration-1000 bg-gradient-to-br ${currentProfile ? BRAINWAVE_PROFILES[currentProfile].color : 'from-zinc-900 to-black'}`} />
            
            <div className="relative">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-3xl font-bold mb-2">
                    {currentProfile ? BRAINWAVE_PROFILES[currentProfile].type : "Ready to focus?"}
                  </h2>
                  <p className="text-zinc-400 max-w-xs text-sm">
                    {currentProfile ? BRAINWAVE_PROFILES[currentProfile].description : "Choose a brainwave state to begin your journey."}
                  </p>
                </div>
                <div className="bg-indigo-500/10 text-indigo-400 px-3 py-1 rounded-full text-xs font-mono border border-indigo-500/20">
                  {currentProfile ? `${BRAINWAVE_PROFILES[currentProfile].frequency} Hz` : '-- Hz'}
                </div>
              </div>

              <Visualizer currentProfile={currentProfile} isPlaying={isPlaying} />

              <div className="flex items-center gap-6 mt-8">
                <button 
                  onClick={togglePlayback}
                  className={`w-16 h-16 rounded-full flex items-center justify-center transition-all transform active:scale-95 ${
                    isPlaying 
                    ? 'bg-zinc-800 text-white hover:bg-zinc-700' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-500 shadow-xl shadow-indigo-600/30'
                  }`}
                >
                  {isPlaying ? (
                    <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>

                <div className="flex-1 space-y-3">
                  <div className="flex justify-between text-xs text-zinc-500 uppercase font-bold tracking-widest">
                    <span>Intensity</span>
                    <span>{Math.round(volume * 100)}%</span>
                  </div>
                  <input 
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={volume}
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Brainwave Selection Grid */}
          <section>
            <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-zinc-500 mb-4 px-2">Brainwave States</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {(Object.keys(BRAINWAVE_PROFILES) as BrainwaveType[]).map((type) => {
                const profile = BRAINWAVE_PROFILES[type];
                const isActive = currentProfile === type;
                return (
                  <button
                    key={type}
                    onClick={() => handleProfileSelect(type)}
                    className={`p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all border ${
                      isActive 
                      ? 'bg-indigo-600/20 border-indigo-500 text-indigo-100' 
                      : 'glass border-white/5 text-zinc-400 hover:border-white/20'
                    }`}
                  >
                    <span className="text-xl font-bold leading-none">{type.charAt(0)}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider">{type}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Benefits Section */}
          {currentProfile && (
            <section className="glass rounded-3xl p-6 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <h3 className="text-sm font-bold text-zinc-400 mb-4 flex items-center gap-2 uppercase tracking-widest">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Target Benefits
              </h3>
              <div className="flex flex-wrap gap-2">
                {BRAINWAVE_PROFILES[currentProfile].benefits.map((benefit, i) => (
                  <span key={i} className="px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-xs text-zinc-300">
                    {benefit}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Ambient Sounds Placeholder */}
          <section>
             <h3 className="text-xs uppercase font-bold tracking-[0.2em] text-zinc-500 mb-4 px-2">Atmosphere</h3>
             <div className="flex gap-4">
                {AMBIENT_SOUNDS.map(sound => (
                  <button key={sound.id} className="glass p-3 rounded-xl flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors border border-white/5">
                    <span>{sound.icon}</span>
                    <span>{sound.name}</span>
                  </button>
                ))}
             </div>
          </section>
        </div>

        {/* Right Column: ZenGuide AI */}
        <div className="lg:col-span-5 space-y-8">
          <ZenGuide />
          
          <div className="glass rounded-3xl p-6">
            <h4 className="text-sm font-bold mb-3 uppercase tracking-wider text-indigo-400">Meditation Pro Tip</h4>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Binaural beats work best with <strong>headphones</strong>. They create a third frequency in your brain by playing slightly different tones in each ear, helping entrain your mind to the target state.
            </p>
          </div>
        </div>

      </main>

      <footer className="mt-16 text-zinc-600 text-[10px] uppercase tracking-[0.3em] font-medium text-center pb-8">
        &copy; 2024 ZenWave &bull; Neuro-Acoustic Meditation
      </footer>
    </div>
  );
};

export default App;
