import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full fixed top-0 left-0 z-50 bg-black/40 backdrop-blur-md border-b border-white/10">

      <div className="max-w-300 mx-auto px-5 md:px-8 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          Sanskriti<span className="text-blue-500">.</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-sm font-medium text-gray-300">

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Home
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Programs
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Research
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Placements
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Contact
          </li>

        </ul>

        {/* Desktop Button */}
        <button className="hidden md:block bg-blue-500 hover:bg-blue-600 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] transition-all duration-300 px-5 py-2 rounded-xl font-medium">
          Apply Now
        </button>

        {/* Mobile Icon */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#0B1020]/95 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
          menuOpen
            ? "max-h-100 py-6"
            : "max-h-0"
        }`}
      >

        <ul className="flex flex-col items-center gap-6 text-gray-300">

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Home
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Programs
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Research
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Placements
          </li>

          <li className="hover:text-white transition-all duration-300 cursor-pointer">
            Contact
          </li>

          <button className="bg-blue-500 hover:bg-blue-600 transition-all duration-300 px-6 py-3 rounded-xl font-medium">
            Apply Now
          </button>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;