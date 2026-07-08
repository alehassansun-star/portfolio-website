import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaInstagram, FaEnvelope } from 'react-icons/fa';

const projects = [
  { title: "Project Alpha", tech: "React, Node.js", desc: "A futuristic web dashboard with real-time analytics." },
  { title: "Quantum API", tech: "Express, MongoDB", desc: "Scalable backend architecture with JWT authentication." },
  { title: "Neon UI", tech: "Tailwind, Framer", desc: "A premium glassmorphism UI component library." }
];

const ProjectsContact = () => {
  return (
    <section id="projects" className="w-full max-w-6xl mx-auto px-6 py-20">
      <div className="mb-32">
        <h2 className="text-4xl font-bold text-center mb-16">Featured <span className="text-neonPurple">Projects</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((proj, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              whileHover={{ scale: 1.05 }}
              className="group relative bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-neonBlue/50 transition-colors"
            >
              <div className="h-48 bg-gray-900/50 flex items-center justify-center border-b border-white/10 group-hover:bg-gray-800/50 transition-colors">
                <span className="text-gray-600 italic">Image Placeholder</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
                <p className="text-sm text-neonBlue mb-4 font-mono">{proj.tech}</p>
                <p className="text-gray-400 text-sm mb-6">{proj.desc}</p>
                <div className="flex space-x-4">
                  <button className="text-sm px-4 py-2 bg-white/10 rounded hover:bg-neonBlue hover:text-black transition-colors">Live Demo</button>
                  <button className="text-sm px-4 py-2 border border-white/20 rounded hover:bg-white/20 transition-colors">GitHub</button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10"
      >
        <h2 className="text-3xl font-bold text-center mb-8">Initiate <span className="text-neonBlue">Contact</span></h2>
        <form className="space-y-6">
          <div>
            <input type="text" placeholder="Name" className="w-full bg-darkBg/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-neonBlue transition-colors" />
          </div>
          <div>
            <input type="email" placeholder="Email" className="w-full bg-darkBg/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-neonPurple transition-colors" />
          </div>
          <div>
            <textarea placeholder="Message" rows="4" className="w-full bg-darkBg/50 border border-white/10 rounded-lg p-4 text-white focus:outline-none focus:border-neonBlue transition-colors"></textarea>
          </div>
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-neonBlue to-neonPurple text-white font-bold tracking-wider"
          >
            SEND TRANSMISSION
          </motion.button>
        </form>

        <div className="flex justify-center space-x-6 mt-10">
          {[FaGithub, FaLinkedin, FaInstagram, FaEnvelope].map((Icon, i) => (
            <motion.a 
              key={i} 
              href="#" 
              whileHover={{ y: -5, color: '#00F0FF' }}
              className="text-gray-400 text-2xl transition-colors"
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default ProjectsContact;