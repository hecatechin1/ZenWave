
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { BrainwaveType, BrainwaveProfile } from '../types';
import { BRAINWAVE_PROFILES } from '../constants';

interface AudioEngineProps {
  currentProfile: BrainwaveType | null;
  isPlaying: boolean;
  masterVolume: number;
}

const AudioEngine: React.FC<AudioEngineProps> = ({ currentProfile, isPlaying, masterVolume }) => {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const leftOscRef = useRef<OscillatorNode | null>(null);
  const rightOscRef = useRef<OscillatorNode | null>(null);
  const leftGainRef = useRef<GainNode | null>(null);
  const rightGainRef = useRef<GainNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  const cleanup = useCallback(() => {
    if (leftOscRef.current) {
      leftOscRef.current.stop();
      leftOscRef.current.disconnect();
    }
    if (rightOscRef.current) {
      rightOscRef.current.stop();
      rightOscRef.current.disconnect();
    }
    if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
      audioCtxRef.current.close();
    }
    audioCtxRef.current = null;
  }, []);

  const initializeAudio = useCallback((profile: BrainwaveProfile) => {
    cleanup();

    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(masterVolume, ctx.currentTime);
    masterGain.connect(ctx.destination);
    masterGainRef.current = masterGain;

    // Binaural Beat: Left Ear = baseFreq, Right Ear = baseFreq + targetFreq
    const leftOsc = ctx.createOscillator();
    const rightOsc = ctx.createOscillator();
    const leftPanner = ctx.createStereoPanner();
    const rightPanner = ctx.createStereoPanner();
    const leftGain = ctx.createGain();
    const rightGain = ctx.createGain();

    leftOsc.type = 'sine';
    rightOsc.type = 'sine';
    leftOsc.frequency.setValueAtTime(profile.baseFrequency, ctx.currentTime);
    rightOsc.frequency.setValueAtTime(profile.baseFrequency + profile.frequency, ctx.currentTime);

    leftPanner.pan.setValueAtTime(-1, ctx.currentTime);
    rightPanner.pan.setValueAtTime(1, ctx.currentTime);

    leftGain.gain.setValueAtTime(0.5, ctx.currentTime);
    rightGain.gain.setValueAtTime(0.5, ctx.currentTime);

    leftOsc.connect(leftGain).connect(leftPanner).connect(masterGain);
    rightOsc.connect(rightGain).connect(rightPanner).connect(masterGain);

    leftOsc.start();
    rightOsc.start();

    leftOscRef.current = leftOsc;
    rightOscRef.current = rightOsc;
    leftGainRef.current = leftGain;
    rightGainRef.current = rightGain;
  }, [cleanup, masterVolume]);

  useEffect(() => {
    if (isPlaying && currentProfile) {
      initializeAudio(BRAINWAVE_PROFILES[currentProfile]);
    } else {
      cleanup();
    }
    return () => cleanup();
  }, [isPlaying, currentProfile, initializeAudio, cleanup]);

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(masterVolume, audioCtxRef.current.currentTime, 0.1);
    }
  }, [masterVolume]);

  return null; // Logic-only component
};

export default AudioEngine;
