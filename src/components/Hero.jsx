import { motion } from "framer-motion";

function Hero() {
  return (
        <section
        className="min-h-screen flex items-center justify-center px-6 pt-32 relative overflow-hidden bg-cover bg-center"
        style={{
            backgroundImage:
            "url('https://images.unsplash.com/photo-1562774053-701939374585?q=80&w=2070&auto=format&fit=crop')",
        }}
        >
        <div className="absolute inset-0 bg-black/70 z-0"></div>
      {/* Background Glow */}
      <div className="absolute w-150 h-150 bg-blue-500/20 blur-3xl rounded-full -top-37.5 -left-37.5" />
      <div className="absolute -bottom-50 -right-25 w-125 h-125 bg-purple-500/10 blur-3xl rounded-full"></div>

      <div className="max-w-300 mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          <p className="text-blue-400 uppercase tracking-[4px] mb-4 text-sm">
            Admissions Open 2025
          </p>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            Crafting <span className="text-blue-500">Visionaries</span> For The Future
          </h1>

          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
            An ecosystem of excellence where innovation, creativity,
            and technology combine to shape tomorrow’s leaders.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-blue-500 hover:bg-blue-600 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] px-8 py-4 rounded-xl font-semibold transition">
              Explore Programs
            </button>

            <button className="border border-white/20 hover:bg-white/10 px-8 py-4 rounded-xl font-semibold transition">
              Learn More
            </button>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 md:flex gap-8 mt-14">

            <div>
              <h2 className="text-3xl font-bold">500+</h2>
              <p className="text-gray-400">Patents Filed</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">98%</h2>
              <p className="text-gray-400">Placement Rate</p>
            </div>

            <div>
              <h2 className="text-3xl font-bold">#1</h2>
              <p className="text-gray-400">Innovation Rank</p>
            </div>

          </div>

        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-[#121932]/90 backdrop-blur-lg border border-white/10 rounded-2xl p-6 md:p-8 shadow-2xl w-full"
        >

          <h2 className="text-3xl font-bold mb-6">
            Admissions Open
          </h2>

          <div className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl p-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl p-4 outline-none"
            />

            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full bg-[#0B1020] border border-white/10 rounded-xl p-4 outline-none"
            />

            <select className="w-full bg-[#0B1020] border border-white/10 rounded-xl p-4 outline-none">
              <option>Select Program</option>
              <option>B.Tech</option>
              <option>MBA</option>
              <option>BCA</option>
              <option>MCA</option>
            </select>

            <button className="w-full bg-blue-500 hover:bg-blue-600 transition py-4 rounded-xl font-semibold">
              Register Now
            </button>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;