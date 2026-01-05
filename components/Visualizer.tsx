
import React, { useRef, useEffect } from 'react';
import { BrainwaveType } from '../types';
import { BRAINWAVE_PROFILES } from '../constants';

interface VisualizerProps {
  currentProfile: BrainwaveType | null;
  isPlaying: boolean;
}

const Visualizer: React.FC<VisualizerProps> = ({ currentProfile, isPlaying }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let offset = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (isPlaying && currentProfile) {
        const profile = BRAINWAVE_PROFILES[currentProfile];
        const freq = profile.frequency;
        
        ctx.beginPath();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#818cf8';
        
        const width = canvas.width;
        const height = canvas.height;
        const centerY = height / 2;
        const amplitude = isPlaying ? 30 : 5;
        const speed = freq / 20;

        for (let x = 0; x < width; x++) {
          const y = centerY + Math.sin(x * 0.02 + offset) * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        
        ctx.stroke();
        offset += speed;
      } else {
        // Draw flat line
        ctx.beginPath();
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(255,255,255,0.1)';
        ctx.moveTo(0, canvas.height / 2);
        ctx.lineTo(canvas.width, canvas.height / 2);
        ctx.stroke();
      }
      
      animationFrameId = window.requestAnimationFrame(render);
    };

    render();
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [isPlaying, currentProfile]);

  return (
    <div className="w-full h-32 glass rounded-2xl overflow-hidden relative">
      <canvas 
        ref={canvasRef} 
        width={800} 
        height={128} 
        className="w-full h-full"
      />
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <p className="text-zinc-600 text-sm font-medium">Select a wave and press play</p>
        </div>
      )}
    </div>
  );
};

export default Visualizer;
