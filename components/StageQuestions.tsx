import React from 'react';
import { Question } from '../types';

interface QuestionsProps {
  question: Question;
  onAnswer: (value: string) => void;
}

const StageQuestions: React.FC<QuestionsProps> = ({ question, onAnswer }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full relative z-10 p-6">
      {/* Key is used to force re-render animation on new question */}
      <div 
        key={question.id}
        className="bg-gradient-to-b from-black/40 to-rose-950/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-rose-500/20 shadow-[0_0_60px_rgba(225,29,72,0.3)] text-center animate-fade-in w-full max-w-2xl"
      >
        <h3 className={`font-amiri text-white mb-12 leading-relaxed drop-shadow-md ${question.phase === 'peak' ? 'text-3xl md:text-5xl font-bold text-amber-100' : 'text-2xl md:text-4xl'}`}>
          {question.text}
        </h3>

        <div className="grid gap-6 w-full">
          {question.options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => onAnswer(option.value)}
              className="group relative w-full p-4 md:p-6 bg-white/5 hover:bg-rose-900/40 border border-white/10 hover:border-rose-400/50 rounded-xl transition-all duration-500 transform hover:-translate-y-1"
            >
              <div className="absolute inset-0 bg-rose-500/0 group-hover:bg-rose-500/10 rounded-xl transition-colors duration-500"></div>
              <span className="font-amiri text-xl md:text-2xl text-rose-50 group-hover:text-white block w-full text-center">
                {option.text}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StageQuestions;
