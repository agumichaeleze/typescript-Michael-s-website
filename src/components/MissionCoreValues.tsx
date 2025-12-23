import { motion } from "framer-motion";

export default function MissionCoreValues() {
  return (
    <div>
      {/* MISSION SECTION */}
      <motion.section
        className="py-12 px-5 transition-colors duration-500"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="container flex flex-col md:flex-row items-start md:items-center gap-10 md:justify-between">
          <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-[#dd183b] border-l-4 border-[#dd183b] pl-4">
            Mission Statement
          </h3>
          <p className="text-base md:text-lg leading-relaxed max-w-3xl">
            To become a leading institution for computing education and training,
            recognized for excellence in teaching, research, and innovation.
          </p>
        </div>
      </motion.section>

      <hr className="container border-gray-300 my-5" />

      {/* CORE VALUES */}
      <motion.section
        className="py-5 px-5 transition-colors duration-500"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="container flex flex-col md:flex-row items-start md:items-center gap-10 md:justify-between">
          <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-[#dd183b] border-l-4 border-[#dd183b] pl-4">
            Our Core Values
          </h3>
          <div className="space-y-5 text-base md:text-lg leading-relaxed max-w-3xl">
            <p>
              We are committed to excellent teaching and learning activities. We
              practice constructionist models of learning, mastery learning,
              experiential and activity-based learning.
            </p>
            <p>
              We believe in functional education, life-long learning,
              leadership training, entrepreneurship education, and inclusivity
              so that no individual is left behind — education is the right of
              everyone.
            </p>
            <p>
              We emphasize skills, character, and expertise in all areas of life.
            </p>
          </div>
        </div>
      </motion.section>

      <hr className="container border-gray-300 my-5" />

      {/* OUR STANDARD */}
      <motion.section
        className="py-5 px-5 transition-colors duration-500"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <div className="container flex flex-col md:flex-row items-start md:items-center gap-10 md:justify-between mb-10">
          <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-wide text-[#dd183b] border-l-4 border-[#dd183b] pl-4">
            Our Standard
          </h3>
          <ul className="list-disc pl-5 space-y-3 text-base md:text-lg leading-relaxed max-w-3xl">
            <li>Expert instructors with industry experience</li>
            <li>State-of-the-art facilities and equipment</li>
            <li>Hands-on learning and project-based training</li>
            <li>Flexible scheduling and online learning options</li>
            <li>Career support and job placement assistance</li>
          </ul>
        </div>
      </motion.section>
    </div>
  );
}
