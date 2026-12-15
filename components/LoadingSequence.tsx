import React, { useState, useEffect } from 'react';

interface LoadingSequenceProps {
  onComplete: () => void;
}

const LoadingSequence: React.FC<LoadingSequenceProps> = ({ onComplete }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 620);

    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 900);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="presentation"
      aria-hidden="true"
      onClick={onComplete}
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#432724] overflow-hidden cursor-pointer select-none transition-opacity duration-250 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div
        className={`relative z-10 flex flex-col items-center justify-center px-6 text-center transition-transform duration-250 ${
          exiting ? 'scale-110' : 'smash-intro-pop'
        }`}
      >
        <img
          src="/logos/smashb-logo-4.svg"
          alt="Smash B"
          width={280}
          height={280}
          className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 object-contain"
          loading="eager"
          decoding="sync"
        />

        <p className="mt-5 font-primary text-2xl sm:text-3xl md:text-4xl uppercase tracking-wide text-[#EBE5D0]">
          Stay <span className="text-[#FF1C00]">Smashin&apos;.</span>
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
        aria-label="Skip intro"
        className="absolute bottom-8 right-6 z-20 rounded-xl bg-[#EBE5D0] text-[#432724] font-bold text-xs uppercase px-5 py-2.5 tap-target hover:bg-[#D8CEB2] transition-colors"
      >
        Skip
      </button>
    </div>
  );
};

export default LoadingSequence;
