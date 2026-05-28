import { motion } from "framer-motion";

function News() {

  const newsData = [
  {
    category: "Culture",
    title: "Harmony In Diversity: Annual Cultural Fest",
    date: "15 Sep 2024",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2070&auto=format&fit=crop"
  },
  {
    category: "Innovation",
    title: "Innovation Fair: Robotics & AI",
    date: "05 Dec 2024",
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=2070&auto=format&fit=crop"
  },
  {
    category: "Sports",
    title: "Championship Victory: Football Finals",
    date: "20 Nov 2024",
    image:
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?q=80&w=2070&auto=format&fit=crop"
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
            Campus Chronicles
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Stories & Highlights
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Stay connected with the latest happenings, achievements,
            and memorable moments from campus life.
          </p>

        </motion.div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {newsData.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#0B1020] border border-white/10 overflow-hidden rounded-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Image */}
              <div className="h-56 overflow-hidden relative">

                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>

              </div>

              {/* Content */}
              <div className="p-8">

                <p className="text-blue-400 text-sm mb-3">
                  {item.category}
                </p>

                <h3 className="text-2xl font-bold mb-4 leading-snug">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-sm">
                  {item.date}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default News;