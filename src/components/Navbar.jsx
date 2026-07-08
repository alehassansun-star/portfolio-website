import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/5 backdrop-blur-md border-b border-white/10 py-4 shadow-lg shadow-neonPurple/10' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-neonBlue to-neonPurple">
          A~H
        </h1>
        <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-gray-400">
          <a href="#hero" className="hover:text-neonBlue transition-colors">Home</a>
          <a href="#skills" className="hover:text-neonPurple transition-colors">Skills</a>
          <a href="#projects" className="hover:text-neonBlue transition-colors">Projects</a>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;