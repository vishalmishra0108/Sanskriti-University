import { motion } from "framer-motion";

function Recruiters() {

  const companies = [
    "Microsoft",
    "Google",
    "Amazon",
    "Infosys",
    "TCS",
    "Wipro",
    "IBM",
    "Accenture",
    "Oracle",
    "Adobe",
    "Samsung",
    "Capgemini"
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
          className="text-center mb-16"
        >

          <p className="text-blue-400 uppercase tracking-[3px] mb-4 text-sm">
            Placements
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Our Top Recruiters
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Leading global companies trust our students for their
            innovation, technical expertise, and leadership skills.
          </p>

        </motion.div>

        {/* Recruiters Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">

          {companies.map((company, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-[#0B1020] border border-white/10 rounded-2xl p-8 flex items-center justify-center hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] hover:-translate-y-2 transition-all duration-300"
            >

              <h3 className="text-xl font-semibold text-gray-200">
                {company}
              </h3>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Recruiters;