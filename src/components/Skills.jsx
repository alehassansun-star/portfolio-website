import { motion } from 'framer-motion';

const skillsData = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Tailwind"] },
  { category: "Backend", items: ["Node.js", "Express", "MongoDB", "SQL", "Java"] },
  { category: "Tools", items: ["Git", "Figma", "Postman", "Linux", "Docker"] }
];

const Skills = () => {
  return (
    <section id="skills" className="w-full max-w-6xl mx-auto px-6 py-20">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl font-bold mb-4">Core <span className="text-neonBlue">Capabilities</span></h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Leveraging a robust stack of modern technologies to engineer scalable, high-performance web applications.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillsData.map((skillGroup, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ y: -10, rotateX: 5, rotateY: -5 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 hover:shadow-[0_0_30px_rgba(138,43,226,0.2)] transition-all duration-300"
          >
            <h3 className="text-2xl font-semibold mb-6 text-neonPurple">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-3">
              {skillGroup.items.map((item, i) => (
                <span 
                  key={i} 
                  className="px-4 py-2 bg-darkBg/50 border border-white/5 rounded-full text-sm text-gray-300 hover:text-neonBlue hover:border-neonBlue/50 transition-colors cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;