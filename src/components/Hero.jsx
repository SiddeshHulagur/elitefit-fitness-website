function Hero() {
  return (
    <section className="bg-black text-white pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Transform Your Fitness <br /> With Expert Coaching
          </h1>

          <p className="text-gray-400 mt-6">
            Personalized training programs designed to help you get stronger,
            healthier, and more confident.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <button className="bg-green-500 text-black px-6 py-3 rounded-md font-semibold">
              Book Free Consultation
            </button>
            <button className="border border-gray-600 px-6 py-3 rounded-md">
              View Programs
            </button>
          </div>
        </div>

        <div className="h-64 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex flex-col items-center justify-center text-center">
          <span className="text-lg font-semibold">Client Results</span>
          <span className="text-sm opacity-70">Before & After</span>
        </div>
      </div>
    </section>
  );
}

export default Hero;
