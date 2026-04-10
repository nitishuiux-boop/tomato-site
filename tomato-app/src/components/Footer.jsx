import { useState } from 'react';

const STATS = [
  { icon: '⚖️', label: 'Legal Status',   lines: ['Fruit (botanically)', 'Vegetable (legally)', 'Icon (spiritually)'] },
  { icon: '📊', label: 'By the Numbers', lines: ['10,000+ varieties', '182M tonnes/year', '95% water content'] },
  { icon: '🏆', label: 'Awards',         lines: ['Most Litigated Produce', 'Best Supporting Role in Salads', 'Space Explorer (2013)'] },
];

function getRespectMessage(count) {
  if (count === 0)  return 'Click it. You know you want to.';
  if (count < 5)    return 'The tomato nods appreciatively.';
  if (count < 15)   return "OK you can stop now... or don't.";
  if (count < 30)   return 'The tomato is getting uncomfortable.';
  return '🍅 TOMATO HAS ACHIEVED ENLIGHTENMENT 🍅';
}

export default function Footer() {
  const [count, setCount] = useState(0);

  return (
    <footer className="bg-gray-900 text-white py-18 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="text-6xl mb-6 inline-block animate-wiggle">🍅</div>
        <h3 className="font-fredoka text-4xl font-bold mb-2">TOMATO WORLD</h3>
        <p className="font-nunito text-gray-400 text-sm mb-8">
          No tomatoes were harmed in the making of this webpage.
          <br />
          Several facts were slightly exaggerated for comedic effect.
          <br />
          The tomato approves.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
          <button
            onClick={() => setCount((c) => c + 1)}
            className="clay-red bg-tomato-600 text-white font-fredoka text-lg font-semibold px-6 py-3 rounded-2xl cursor-pointer hover:-translate-y-1 transition-all duration-200"
          >
            Respect the Tomato ({count})
          </button>
          <span className="font-nunito text-gray-500 text-sm">
            {getRespectMessage(count)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm font-nunito text-gray-500 mb-10">
          {STATS.map((s, i) => (
            <div key={i} className="clay bg-gray-800 rounded-2xl p-4">
              <div className="text-2xl mb-2">{s.icon}</div>
              <strong className="text-gray-300">{s.label}</strong>
              <p className="mt-1">{s.lines.join('\n').split('\n').map((l, j) => (
                <span key={j}>{l}<br /></span>
              ))}</p>
            </div>
          ))}
        </div>

        <p className="font-nunito text-xs text-gray-600">
          Made with 🍅 and mild obsession · Not affiliated with actual tomatoes · They can't read anyway
        </p>
      </div>
    </footer>
  );
}
