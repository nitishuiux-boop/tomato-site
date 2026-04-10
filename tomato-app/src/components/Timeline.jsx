import { TIMELINE } from '../data/tomatoData';

export default function Timeline() {
  return (
    <section className="py-24 px-4 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-fredoka text-5xl font-bold text-tomato-700">
            A Brief History of Drama
          </h2>
          <p className="font-nunito text-gray-500 mt-2 text-lg">
            The tomato's chaotic journey through time
          </p>
        </div>

        <div className="relative">
          {/* Vertical spine */}
          <div className="absolute left-5 top-0 bottom-0 w-1 bg-gradient-to-b from-tomato-400 via-leaf-400 to-tomato-400 rounded-full" />

          <div className="flex flex-col gap-8 pl-16">
            {TIMELINE.map((e, i) => (
              <div key={i} className="relative group">
                {/* Node dot */}
                <div className="absolute -left-[3.25rem] top-1 w-10 h-10 rounded-full bg-tomato-500 border-4 border-white shadow-md flex items-center justify-center text-lg group-hover:scale-125 transition-transform duration-200">
                  {e.icon}
                </div>
                <div className="clay bg-rose-50 rounded-2xl p-4 hover:translate-x-2 transition-transform duration-200">
                  <span className="font-fredoka text-tomato-600 font-bold text-sm">{e.year}</span>
                  <p className="font-nunito text-gray-700 mt-1">{e.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
