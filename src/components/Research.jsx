import { motion } from "framer-motion";

function Research() {

  const researchAreas = [
    {
      title: "Advanced AI & Robotics",
      description:
        "Pioneering intelligent systems and next-generation automation technologies."
    },
    {
      title: "Quantum Computing",
      description:
        "Exploring future computational power for solving complex global challenges."
    },
    {
      title: "Bio Genetics",
      description:
        "Unlocking the secrets of life through advanced genomic and biological research."
    }
  ];

  return (
    <section className="relative py-20 md:py-28 px-5 md:px-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent"></div>

      <div className="max-w-300 mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-blue-400 uppercase tracking-[3px] mb-4 text-sm">
            Innovation Hub
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Cutting Edge Research
          </h2>

          <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed">
            We push the boundaries of knowledge through interdisciplinary
            collaboration, innovation, and impactful research initiatives.
          </p>

        </motion.div>

        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">

          <div className="bg-[#121932] border border-white/10 rounded-2xl p-8 text-center">
            <h3 className="text-4xl font-bold text-blue-500 mb-3">
              2,500+
            </h3>
            <p className="text-gray-400">
              Research Papers
            </p>
          </div>

          <div className="bg-[#121932] border border-white/10 rounded-2xl p-8 text-center">
            <h3 className="text-4xl font-bold text-blue-500 mb-3">
              2,700+
            </h3>
            <p className="text-gray-400">
              Patents Filed
            </p>
          </div>

          <div className="bg-[#121932] border border-white/10 rounded-2xl p-8 text-center">
            <h3 className="text-4xl font-bold text-blue-500 mb-3">
              30+
            </h3>
            <p className="text-gray-400">
              Books Published
            </p>
          </div>

          <div className="bg-[#121932] border border-white/10 rounded-2xl p-8 text-center">
            <h3 className="text-4xl font-bold text-blue-500 mb-3">
              12M+
            </h3>
            <p className="text-gray-400">
              Research Grants
            </p>
          </div>

        </div>

        {/* Research Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {researchAreas.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#121932] border border-white/10 rounded-2xl p-10 hover:border-blue-500/40 transition-all duration-300"
            >

              <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center text-3xl mb-6">
                🚀
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-relaxed">
                {item.description}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Research;