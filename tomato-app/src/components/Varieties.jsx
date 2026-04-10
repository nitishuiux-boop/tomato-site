import { VARIETIES } from '../data/tomatoData';

export default function Varieties() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-fredoka text-5xl font-bold text-tomato-700">
            The Tomato Extended Universe
          </h2>
          <p className="font-nunito text-gray-500 mt-2 text-lg">Each one contains multitudes.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
          {VARIETIES.map((v, i) => (
            <div
              key={i}
              className={`${v.color} ring-4 ${v.ring} rounded-3xl p-6 text-center hover:scale-105 hover:rotate-1 transition-all duration-200 cursor-default`}
            >
              <div className="text-5xl mb-3">{v.emoji}</div>
              <div className="font-fredoka text-xl font-bold text-gray-800">{v.name}</div>
              <div className="font-nunito text-xs text-gray-500 mt-1 italic">{v.adj}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
