import React, { useEffect, useRef, useState } from 'react';
import { AUDIO_URL } from '../constants';

interface MusicPlayerProps {
  isPlaying: boolean;
  volume?: number;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ isPlaying, volume = 0.5 }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.volume = 0; // Start at 0
        audioRef.current.play().catch(e => console.log("Autoplay blocked, waiting for interaction", e));
        
        // Fade in
        let vol = 0;
        const fadeInterval = setInterval(() => {
          if (audioRef.current && vol < volume) {
            vol += 0.05;
            audioRef.current.volume = Math.min(vol, volume);
          } else {
            clearInterval(fadeInterval);
          }
        }, 200);
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = muted ? 0 : volume;
    }
  }, [volume, muted]);

  if (!isPlaying) return null;

  return (
    <div className="fixed top-4 left-4 z-50">
      <audio ref={audioRef} src={AUDIO_URL} loop />
      <button 
        onClick={() => setMuted(!muted)}
        className="text-white/50 hover:text-white/90 transition-colors p-2 rounded-full border border-white/20 bg-black/20 backdrop-blur-sm"
      >
        {muted ? (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 9.75 21 12m0 0-3.75 2.25M21 12H3" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.59c.978.281 2.261.917 2.261 2.583q0 .146-.025.293M3.75 6v12A2.25 2.25 0 006 18h12a2.25 2.25 0 002.25-2.25V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6z" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default MusicPlayer;
