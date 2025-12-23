import CountUp from "react-countup";
import { motion } from "framer-motion";

function StatsSection() {
  const stats = [
    { label: "Current Enrollments", value: 70, suffix: "+" },
    { label: "Qualified Staff", value: 35, suffix: "+" },
    { label: "Courses", value: 10, suffix: "+" },
    { label: "Past Graduates", value: 25, suffix: "k+" },
  ];

  return (
    <section className="py-20  transition-colors duration-500">
      <div className="container">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-4xl font-extrabold mb-12 text-center text-[#dd183b]"
        >
          Michael School of Computing at a Glance
        </motion.h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-800 shadow-md rounded-2xl py-8 px-4 hover:shadow-lg hover:scale-105 transition-all duration-300"
            >
              <h3 className="text-5xl md:text-6xl font-extrabold text-[#dd183b] mb-2">
                <CountUp end={item.value} duration={3} />
                {item.suffix}
              </h3>
              <p className="text-sm md:text-lg font-medium text-gray-700 dark:text-gray-300">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;
