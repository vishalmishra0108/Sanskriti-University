import { motion } from "framer-motion";

function Testimonials() {

  const testimonials = [
    {
      name: "Aarav Patel",
      course: "B.Tech CS, 3rd Year",
      review:
        "The practical exposure here is unmatched. The labs are modern and the faculty genuinely supports innovation."
    },
    {
      name: "Priya Sharma",
      course: "MBA, Final Year",
      review:
        "Sanskriti University gave me confidence, leadership skills, and amazing placement opportunities."
    },
    {
      name: "Rohan Gupta",
      course: "Biotechnology",
      review:
        "Amazing campus life and supportive environment. I’ve learned so much both academically and personally."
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
            Testimonials
          </p>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Stories Of Transformation
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto">
            Hear from students and alumni who have transformed
            their careers and lives through our ecosystem.
          </p>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {testimonials.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-[#121932] border border-white/10 p-8 rounded-2xl hover:border-blue-500/40 transition-all duration-300"
            >

              {/* Top */}
              <div className="flex items-center gap-4 mb-6">

                <img
                  src={`https://i.pravatar.cc/150?img=${index + 10}`}
                  alt=""
                  className="w-16 h-16 rounded-full object-cover"
                />

                <div>
                  <h3 className="text-xl font-semibold">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {item.course}
                  </p>
                </div>

              </div>

              {/* Review */}
              <p className="text-gray-300 leading-relaxed">
                “{item.review}”
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Testimonials;