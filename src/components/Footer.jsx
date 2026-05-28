function Footer() {
  return (
    <footer className="bg-[#121932] border-t border-white/10 py-16 px-6">

      <div className="max-w-300 mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Sanskriti<span className="text-blue-500">.</span>
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Dedicated to excellence in teaching, learning,
            innovation, and leadership development.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li className="hover:text-white cursor-pointer transition">
              Home
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Admissions
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Placements
            </li>

            <li className="hover:text-white cursor-pointer transition">
              Research
            </li>

          </ul>
        </div>

        {/* Programs */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Programs
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>B.Tech</li>
            <li>MBA</li>
            <li>BCA</li>
            <li>MCA</li>

          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <ul className="space-y-3 text-gray-400">

            <li>Mathura, Uttar Pradesh</li>
            <li>+91 9876543210</li>
            <li>admissions@sanskriti.edu</li>

          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-500 text-sm">
        © 2025 Sanskriti University. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;