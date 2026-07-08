import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import ProjectsContact from './components/ProjectsContact';

function App() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="relative min-h-screen bg-darkBg text-white font-sans overflow-hidden selection:bg-neonBlue selection:text-black">
      {/* Dynamic Cursor Spotlight Effect */}
      <div 
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(138, 43, 226, 0.1), transparent 80%)`
        }}
      />
      
      {/* Animated Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-neonPurple rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-neonBlue rounded-full mix-blend-screen filter blur-[150px] opacity-20 animate-pulse delay-1000"></div>

      <Navbar />
      
      <main className="relative z-10 flex flex-col items-center justify-center space-y-32 pb-20">
        <Hero />
        <Skills />
        <ProjectsContact />
      </main>
    </div>
  );
}

export default App;