function Services() {
  return (
    <section id="services" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-12">What I Help You With</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            ["Websites for Gyms & Trainers", "Modern, mobile-friendly websites that convert visitors."],
            ["High-Converting Landing Pages", "Designed to generate leads and bookings."],
            ["Simple Admin Dashboards", "Easy to manage with clean UI."]
          ].map(([title, desc]) => (
            <div key={title} className="bg-white p-6 rounded-xl border hover:shadow-xl transition">
              <h3 className="font-semibold mb-3">{title}</h3>
              <p className="text-gray-600 text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
