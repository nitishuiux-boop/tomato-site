export default function QuoteBanner() {
  return (
    <section className="py-16 bg-tomato-600 overflow-hidden relative">
      <div className="blob w-96 h-96 bg-tomato-400 opacity-30 top-[-60px] left-[-60px]" />
      <div className="blob w-64 h-64 bg-red-800 opacity-20 bottom-0 right-0" />

      <div className="max-w-3xl mx-auto text-center px-4 relative z-10">
        <div className="text-7xl animate-pulse2 inline-block mb-4">🍅</div>
        <h2 className="font-fredoka text-4xl md:text-5xl font-bold text-white mb-4 leading-snug">
          "In a world of cucumbers,
          <br />
          dare to be a tomato."
        </h2>
        <p className="font-nunito text-red-200 text-lg">— Some Tomato, probably</p>
      </div>
    </section>
  );
}
