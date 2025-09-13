export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md flex justify-between items-center px-5 py-3 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img
          src="/Logo.svg"
          alt="Logo"
          className="h-14"
        />
      </div>

      {/* Nav Links */}
      <nav className="flex items-center gap-8 text-blue-950 text-sm font-medium">
        <a href="#">Overview</a>
        <a href="#">Amenities</a>
        <a href="#">Location</a>
        <button className="border border-blue-950 text-blue-950 px-5 py-2 rounded-md text-sm">
          Set up your business
        </button>
        <button className="bg-[#0d1a33] text-white px-5 py-2 rounded-md text-sm">
          Request Call Back
        </button>
      </nav>
    </header>
  );
}
