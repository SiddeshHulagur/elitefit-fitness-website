function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-white font-bold text-xl">EliteFit</h1>

        <div className="hidden md:flex gap-6 text-gray-300">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

        <button className="bg-green-500 text-black px-4 py-2 rounded-md font-semibold">
          Get Started
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
