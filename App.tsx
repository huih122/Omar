import React, { useState, useEffect } from 'react';
import { AppStage } from './types';
import { QUESTIONS } from './constants';
import Petals from './components/Petals';
import MusicPlayer from './components/MusicPlayer';
import StagePrank from './components/StagePrank';
import StageQuestions from './components/StageQuestions';
import StageFinale from './components/StageFinale';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('start');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [volume, setVolume] = useState(0.2); // Start low

  // Determine intensity of visuals based on stage
  const getIntensity = () => {
    if (stage === 'finale') return 'high';
    if (stage === 'questions' && questionIdx > 5) return 'medium';
    return 'low';
  };

  // Start Experience Handler
  const startExperience = () => {
    setMusicPlaying(true);
    setStage('intro');
    // Intro sequence logic
    setTimeout(() => {
      setStage('prank');
    }, 6000); // 6 seconds for intro text
  };

  // Answer Handler
  const handleAnswer = () => {
    const nextIdx = questionIdx + 1;
    
    // Volume Control Logic based on progress
    if (nextIdx === 2) setVolume(0.3);
    if (nextIdx === 5) setVolume(0.5);
    if (nextIdx === 8) setVolume(0.7);

    if (nextIdx < QUESTIONS.length) {
      // Simulate transition delay
      setTimeout(() => {
        setQuestionIdx(nextIdx);
      }, 300);
    } else {
      // Transition to Finale
      setVolume(1.0); // Full volume for finale
      setStage('finale');
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-deep-red overflow-hidden selection:bg-rose-500 selection:text-white">
      {/* Dynamic Background */}
      <div 
        className="absolute inset-0 z-0 transition-opacity duration-[2000ms]"
        style={{
          background: stage === 'start' ? '#000' : 'radial-gradient(circle at center, #4c0519 0%, #000000 100%)',
          opacity: 1
        }}
      />
      
      {/* Subtle overlay texture */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none z-0"></div>

      <MusicPlayer isPlaying={musicPlaying} volume={volume} />
      
      {stage !== 'start' && <Petals intensity={getIntensity()} />}

      {/* Main Content Area */}
      <main className="relative z-10 w-full min-h-screen flex flex-col">
        
        {/* START SCREEN */}
        {stage === 'start' && (
          <div className="flex flex-col items-center justify-center min-h-screen text-center p-6 cursor-pointer" onClick={startExperience}>
            <div className="animate-pulse-slow mb-8">
              <svg xmlns="http://www.w3.org/2000/svg" fill="#be123c" viewBox="0 0 24 24" strokeWidth={0} stroke="currentColor" className="w-24 h-24 filter drop-shadow-[0_0_15px_rgba(220,20,60,0.8)]">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </div>
            <p className="text-white/50 font-amiri text-lg animate-bounce mt-4">اضغطي هنا للبدء</p>
          </div>
        )}

        {/* INTRO TEXT */}
        {stage === 'intro' && (
          <div className="flex items-center justify-center min-h-screen p-8">
            <h1 className="font-aref text-3xl md:text-5xl text-white/90 text-center leading-relaxed animate-fade-in">
              أكو سؤال بسيط…
              <br />
              <span className="text-rose-400">بس جوابه يعنيلي الدنيا كلها.</span>
            </h1>
          </div>
        )}

        {/* PRANK STAGE */}
        {stage === 'prank' && (
          <StagePrank onComplete={() => setStage('questions')} />
        )}

        {/* QUESTIONS STAGE */}
        {stage === 'questions' && (
          <StageQuestions 
            question={QUESTIONS[questionIdx]} 
            onAnswer={handleAnswer} 
          />
        )}

        {/* FINALE STAGE */}
        {stage === 'finale' && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-rose-900/40 via-transparent to-transparent z-0 pointer-events-none"></div>
            <div className="absolute inset-0 bg-amber-500/5 mix-blend-overlay z-0 pointer-events-none animate-pulse-slow"></div>
            <StageFinale />
          </>
        )}
      </main>
    </div>
  );
};

export default App;
