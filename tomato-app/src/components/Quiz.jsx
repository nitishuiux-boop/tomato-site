import { useState, useRef } from 'react';
import { QUIZ_QUESTIONS, QUIZ_RESULTS } from '../data/tomatoData';

function getResult(score) {
  return (
    QUIZ_RESULTS.find((r) => score >= r.range[0] && score <= r.range[1]) ??
    QUIZ_RESULTS[QUIZ_RESULTS.length - 1]
  );
}

export default function Quiz() {
  const [step, setStep]       = useState(0);
  const [score, setScore]     = useState(0);
  const [done, setDone]       = useState(false);
  const [shakingIdx, setShakingIdx] = useState(null);
  const resultRef = useRef(null);

  const handleAnswer = (pts, idx) => {
    setShakingIdx(idx);
    setTimeout(() => {
      setShakingIdx(null);
      const next = score + pts;
      if (step + 1 >= QUIZ_QUESTIONS.length) {
        setScore(next);
        setDone(true);
        setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
      } else {
        setScore(next);
        setStep((s) => s + 1);
      }
    }, 400);
  };

  const reset = () => { setStep(0); setScore(0); setDone(false); };

  const result = getResult(score);

  return (
    <section id="quiz" className="py-24 px-4 bg-gradient-to-b from-orange-50 to-rose-100">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-fredoka text-5xl md:text-6xl font-bold text-tomato-700">
            What Kind of Tomato Are You?
          </h2>
          <p className="font-nunito text-gray-600 mt-3 text-lg">
            A scientifically meaningless but spiritually vital quiz.
          </p>
        </div>

        {!done ? (
          <div className="clay-red bg-white rounded-3xl p-8">
            {/* Progress bar */}
            <div className="flex gap-2 mb-8">
              {QUIZ_QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={`h-2 flex-1 rounded-full transition-all duration-300 ${
                    i <= step ? 'bg-tomato-500' : 'bg-gray-200'
                  }`}
                />
              ))}
            </div>

            <p className="font-nunito text-xs uppercase tracking-widest text-gray-400 mb-2">
              Question {step + 1} of {QUIZ_QUESTIONS.length}
            </p>
            <h3 className="font-fredoka text-2xl font-semibold text-gray-800 mb-6 leading-snug">
              {QUIZ_QUESTIONS[step].q}
            </h3>

            <div className="flex flex-col gap-3">
              {QUIZ_QUESTIONS[step].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(opt.pts, i)}
                  className={`quiz-btn clay bg-rose-50 rounded-2xl px-5 py-4 text-left font-nunito text-gray-700 font-semibold hover:bg-tomato-500 hover:text-white transition-all duration-150 cursor-pointer ${
                    shakingIdx === i ? 'animate-shake' : ''
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            ref={resultRef}
            className="clay-red bg-white rounded-3xl p-10 text-center animate-drip"
          >
            <div className="text-8xl mb-4 animate-bounce2">{result.emoji}</div>
            <p className="font-nunito text-tomato-500 uppercase tracking-widest text-sm font-bold mb-2">
              You are…
            </p>
            <h3 className="font-fredoka text-4xl font-bold text-tomato-700 mb-4">
              {result.title}
            </h3>
            <p className="font-nunito text-gray-600 text-base leading-relaxed mb-8">
              {result.desc}
            </p>
            <button
              onClick={reset}
              className="clay-green bg-leaf-500 text-white font-fredoka text-xl font-semibold px-8 py-3 rounded-2xl cursor-pointer hover:-translate-y-1 transition-all duration-200"
            >
              Retake (Denial is valid)
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
