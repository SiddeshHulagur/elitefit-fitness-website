function About() {
  return (
    <section id="about" className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Built for Fitness & Service Businesses
          </h2>
          <p className="text-gray-400">
            I help gyms, coaches, and fitness professionals build modern
            websites that convert visitors into clients.
          </p>
        </div>

        <div className="bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl p-6">
          <ul className="space-y-3 text-sm">
            <li>✅ Mobile-first design</li>
            <li>✅ SEO-ready structure</li>
            <li>✅ Fast loading</li>
            <li>✅ Easy to manage</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default About;
