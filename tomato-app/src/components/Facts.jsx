import { FACTS } from '../data/tomatoData';

const clayMap = {
  red:    'clay-red bg-red-50',
  green:  'clay-green bg-green-50',
  yellow: 'clay-yellow bg-amber-50',
  purple: 'clay-purple bg-purple-50',
  blue:   'clay-blue bg-blue-50',
  pink:   'clay-pink bg-pink-50',
};

function FactCard({ fact }) {
  return (
    <div className={`${clayMap[fact.color] ?? 'clay bg-white'} rounded-3xl p-6 flex flex-col gap-3 hover:-translate-y-1.5 hover:scale-[1.02] transition-all duration-200 cursor-default`}>
      <div className="text-5xl">{fact.emoji}</div>
      <h3 className="font-fredoka text-xl font-semibold text-gray-800">{fact.title}</h3>
      <p className="font-nunito text-sm text-gray-600 leading-relaxed">{fact.text}</p>
    </div>
  );
}

export default function Facts() {
  return (
    <section id="facts" className="py-24 px-4 bg-gradient-to-b from-rose-50 to-orange-50">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <span className="font-fredoka text-lg font-semibold text-tomato-500 uppercase tracking-widest">
            Completely True Information
          </span>
          <h2 className="font-fredoka text-5xl md:text-6xl font-bold text-tomato-700 mt-2">
            Fun Facts 🍅
          </h2>
          <p className="font-nunito text-gray-500 mt-3 text-lg max-w-lg mx-auto">
            Scientifically accurate. Emotionally devastating.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FACTS.map((f, i) => (
            <FactCard key={i} fact={f} />
          ))}
        </div>
      </div>
    </section>
  );
}
