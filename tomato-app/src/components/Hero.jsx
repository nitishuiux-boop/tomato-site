import { useState } from 'react';

const TICKER_TEXT = Array(6)
  .fill('🍅 TOMATO \u00a0\u00a0 · \u00a0\u00a0 FRUIT NOT VEGGIE \u00a0\u00a0 · \u00a0\u00a0 EST. ~7000 BC \u00a0\u00a0 · \u00a0\u00a0 VERY DRAMATIC \u00a0\u00a0 · \u00a0\u00a0 LEGALLY COMPLICATED \u00a0\u00a0 · \u00a0\u00a0 ')
  .join('');

export default function Hero() {
  const [splat, setSplat] = useState(false);

  const handleClick = () => {
    setSplat(true);
    setTimeout(() => setSplat(false), 600);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-red-50 via-orange-50 to-rose-100 px-4 pt-16 pb-24">
      {/* Background blobs */}
      <div className="blob w-80 h-80 bg-red-400 top-[-60px] left-[-80px]" />
      <div className="blob w-60 h-60 bg-green-400 bottom-10 right-[-40px]" />
      <div className="blob w-40 h-40 bg-orange-300 top-20 right-20" />

      {/* Ticker tape */}
      <div className="ticker-wrap w-full bg-tomato-600 text-white py-2 mb-12 -rotate-[1.5deg] scale-x-110">
        <div className="ticker-inner font-fredoka text-lg font-semibold tracking-wide">
          {TICKER_TEXT}
        </div>
      </div>

      {/* Giant tomato */}
      <button
        className="text-[9rem] leading-none cursor-pointer select-none mb-4 animate-float drop-shadow-2xl bg-transparent border-none outline-none"
        onClick={handleClick}
        aria-label="Click the tomato"
        title="Click me!"
      >
        🍅
      </button>

      {/* Splat overlay */}
      {splat && (
        <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
          <div className="text-[20rem] animate-splat leading-none">💥</div>
        </div>
      )}

      <h1 className="font-fredoka text-6xl md:text-8xl font-bold text-tomato-700 text-center leading-tight drop-shadow-sm">
        TOMATO
      </h1>
      <p className="font-fredoka text-2xl md:text-3xl text-tomato-500 mt-2 text-center">
        The World's Most Misunderstood Produce
      </p>
      <p className="font-nunito text-base md:text-lg text-gray-600 mt-4 text-center max-w-xl leading-relaxed">
        It's a fruit. It's a vegetable. It's a court case from 1893.
        <br />
        It's red, it's round, it's <em>deeply</em> passionate about itself.
      </p>

      <div className="flex flex-col sm:flex-row gap-4 mt-10">
        <a
          href="#facts"
          className="clay-red bg-tomato-600 text-white font-fredoka text-xl font-semibold px-8 py-3 rounded-2xl cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-200 text-center"
        >
          Absorb the Facts
        </a>
        <a
          href="#quiz"
          className="clay-green bg-leaf-500 text-white font-fredoka text-xl font-semibold px-8 py-3 rounded-2xl cursor-pointer hover:-translate-y-1 hover:shadow-xl transition-all duration-200 text-center"
        >
          Take the Quiz
        </a>
      </div>

      <p className="mt-8 text-sm text-gray-400 font-nunito animate-bounce2">
        ↓ scroll if you dare ↓
      </p>
    </section>
  );
}
