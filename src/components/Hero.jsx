import { motion } from 'framer-motion';
import profilePic from '../assets/profile.png';
const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center w-full max-w-6xl mx-auto px-6 pt-20">
      
      {/* Extra Feature: Floating Code Snippets */}
      <motion.div 
        animate={{ y: [0, -20, 0], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 left-10 text-xs text-neonBlue font-mono bg-white/5 p-3 rounded-lg backdrop-blur-sm border border-white/10"
      >
        <code>const buildFuture = () =&gt; true;</code>
      </motion.div>

      <motion.div 
        animate={{ y: [0, 20, 0], opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-40 right-10 text-xs text-neonPurple font-mono bg-white/5 p-3 rounded-lg backdrop-blur-sm border border-white/10"
      >
        <code>import { "{ success }" } from 'hard-work';</code>
      </motion.div>

      <div className="text-center z-10 flex flex-col items-center">
        {/* Glowing Avatar */}
        {/* Glowing Avatar */}
        <motion.div 
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="w-32 h-32 rounded-full mb-8 p-1 bg-gradient-to-tr from-neonBlue to-neonPurple"
        >
          {/* Ye aapki new image hai */}
          <img 
            src={profilePic} 
            alt="Ali Hassan" 
            className="w-full h-full rounded-full object-cover" 
          />
        </motion.div>

        <motion.h1 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-extrabold mb-4"
        >
          Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-neonBlue to-neonPurple">Ali Hassan</span>
        </motion.h1>
        
        <motion.h2 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 mb-6 font-light tracking-wide"
        >
          Software Engineer & Web Developer
        </motion.h2>

        <motion.p 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="max-w-2xl text-gray-500 mb-10"
        >
          I build modern websites, interactive experiences, and creative digital solutions. 
          Bridging the gap between complex logic and stunning futuristic design.
        </motion.p>

        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex space-x-6"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-neonBlue to-neonPurple text-white font-semibold shadow-[0_0_20px_rgba(0,240,255,0.4)]"
          >
            View Projects
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 rounded-full bg-white/10 border border-white/20 hover:bg-white/20 backdrop-blur-md text-white font-semibold transition-all"
          >
            Contact Me
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;