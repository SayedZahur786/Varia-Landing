export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 pt-4 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-3 shadow-lg">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">VARIA</h1>
            </div>


            {/* CTA Button */}
            <div className="flex items-center gap-4">
            <a 
                href="#how-it-works" 
                className="text-white/90 hover:text-white transition-colors duration-200 font-medium"
              >
                How It Works
              </a>
              <a 
                href="#join-waitlist"
                className="bg-white text-black px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors duration-200 shadow-lg"
              >
                Join the Waitlist
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
