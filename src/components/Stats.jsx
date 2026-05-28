import { motion } from "framer-motion";

function Stats() {

  const stats = [
    {
      number: "95%",
      title: "Placement Rate",
    },
    {
      number: "54L",
      title: "Highest Package",
    },
    {
      number: "2500+",
      title: "Research Papers",
    },
    {
      number: "300+",
      title: "Recruiters",
    },
  ];

  return (
    <section className="w-full py-24 bg-[#081028]">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="text-blue-400 uppercase tracking-[4px] text-sm mb-4">
            Why Choose Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Excellence In Every Number
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Our commitment to academic excellence, innovation,
            and career success reflects through our achievements.
          </p>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -8 }}
              className="bg-[#121932] border border-white/10 rounded-2xl p-10 min-h-55 flex flex-col justify-center text-center transition-all duration-300 hover:border-blue-500/40"
            >

              <h3 className="text-5xl font-bold text-blue-500 mb-4">
                {item.number}
              </h3>

              <p className="text-gray-300 text-lg">
                {item.title}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Stats;