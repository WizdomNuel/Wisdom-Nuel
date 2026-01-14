import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight, Cpu, Network, Zap, Database, Cloud, Rocket, Quote, Terminal, Layers, Code } from 'lucide-react';
import { Link } from 'react-router-dom';
import Scene3D from '../components/Scene3D';
import ProjectCard from '../components/ProjectCard';
import TypewriterText from '../components/TypewriterText';
import { PROJECTS, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  const featuredProjects = PROJECTS.filter(p => p.featured);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  // "What I Do" Animation State
  const [isWhatIDoVisible, setIsWhatIDoVisible] = useState(false);
  const whatIDoRef = useRef<HTMLDivElement>(null);

  // Testimonials Carousel State
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Mouse Move Effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20; // -10 to 10 deg
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      setMousePos({ x, y });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer for "What I Do"
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsWhatIDoVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (whatIDoRef.current) observer.observe(whatIDoRef.current);
    return () => observer.disconnect();
  }, []);

  // Testimonial Auto-Play
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handlePrevTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
    setIsAutoPlaying(false);
  };

  const handleNextTestimonial = () => {
    setCurrentTestimonialIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    setIsAutoPlaying(false);
  };

  const currentTestimonial = TESTIMONIALS[currentTestimonialIndex];

  return (
    <>
      {/* --- HERO SECTION --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden perspective-1000">
        <Scene3D />
        
        {/* HUD Elements - Hidden on mobile, visible on desktop */}
        <div className="absolute inset-4 border border-black/5 dark:border-white/5 rounded-3xl pointer-events-none z-20 hidden md:block">
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-neon-cyan/50 rounded-tl-xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-neon-cyan/50 rounded-tr-xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-neon-cyan/50 rounded-bl-xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-neon-cyan/50 rounded-br-xl" />
          
          <div className="absolute top-1/2 left-0 w-1 h-24 bg-gradient-to-b from-transparent via-neon-cyan/30 to-transparent transform -translate-y-1/2" />
          <div className="absolute top-1/2 right-0 w-1 h-24 bg-gradient-to-b from-transparent via-neon-cyan/30 to-transparent transform -translate-y-1/2" />
        </div>

        <div 
          className="container mx-auto px-6 relative z-10 text-center transition-transform duration-100 ease-out"
          style={{ 
            transform: `rotateX(${-mousePos.y * 0.5}deg) rotateY(${mousePos.x * 0.5}deg)` 
          }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 border border-neon-cyan/30 rounded-full bg-neon-cyan/5 backdrop-blur-md hover:bg-neon-cyan/10 transition-colors cursor-default">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-cyan"></span>
            </span>
            <span className="text-neon-cyan text-xs font-mono tracking-widest">SYSTEM ONLINE</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold mb-4 tracking-tighter leading-none select-none">
            <span className="block text-gray-900 dark:text-white mb-2 transform hover:scale-105 transition-transform duration-500">WISDOM</span>
            <span 
              className="glitch block text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-gray-900 dark:via-white to-neon-purple font-black"
              data-text="NUEL"
            >
              NUEL
            </span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-6 tracking-tight min-h-[4rem] md:min-h-[auto]">
            I Build <TypewriterText 
              phrases={[
                "Scalable Software Products", 
                "3D Immersive Experiences", 
                "AI-Driven Solutions",
                "High-Performance Web Apps"
              ]} 
              className="text-neon-cyan" 
            /> That Actually Ship
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light border-l-2 border-neon-purple/50 pl-6 text-left md:text-center md:border-l-0 md:pl-0">
            Software Developer focused on full-stack systems, AI-driven products, and production-ready applications — from idea to deployment.
          </p>
          
          <div className="flex flex-col md:flex-row gap-5 justify-center items-center">
            <Link 
              to="/projects"
              className="relative group px-8 py-4 bg-neon-cyan text-black font-bold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,243,255,0.6)] active:scale-95 flex items-center gap-2"
            >
              {/* Shine effect */}
              <div className="absolute inset-0 bg-white/40 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out skew-y-12" />
              <div className="relative flex items-center gap-2">
                <Cpu className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                View My Work
              </div>
            </Link>
            
            <Link 
              to="/contact"
              className="relative group px-8 py-4 glass-panel text-gray-900 dark:text-white font-bold rounded-lg overflow-hidden hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-300 active:scale-95 flex items-center gap-2"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
              <div className="relative flex items-center gap-2">
                <Network className="w-5 h-5 text-gray-500 group-hover:text-neon-cyan transition-colors" />
                Contact Me
              </div>
            </Link>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 opacity-50">
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </section>

      {/* --- WHAT I DO --- */}
      <section className="py-24 bg-gray-50 dark:bg-dark-900 relative border-t border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="container mx-auto px-6 relative z-10">
          <div 
            ref={whatIDoRef}
            className={`max-w-4xl mx-auto transition-all duration-1000 transform ${isWhatIDoVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-24'}`}
          >
            <div className="glass-panel p-8 md:p-12 rounded-2xl relative overflow-hidden group hover:bg-white/40 dark:hover:bg-white/5 transition-colors duration-500">
               <div className="absolute top-0 right-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none group-hover:bg-neon-purple/20 transition-all duration-700" />
               
               <div className="flex items-center gap-3 mb-6">
                 <Terminal className="w-6 h-6 text-neon-cyan" />
                 <h2 className="text-3xl font-bold text-gray-900 dark:text-white tracking-wide">WHAT I DO</h2>
               </div>

               <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                 I design, build, and ship end-to-end software products. From backend architecture and APIs to clean, usable frontends and deployment pipelines, I focus on systems that are <span className="text-gray-900 dark:text-white font-bold">reliable, scalable, and ready for real users</span>.
               </p>
               
               <p className="text-lg text-neon-cyan font-mono border-l-4 border-neon-cyan pl-4 bg-neon-cyan/5 py-2">
                 I do not build demos. I build products that can grow into businesses.
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- CORE EXPERTISE --- */}
      <section className="py-20 bg-gray-50 dark:bg-dark-900 relative transition-colors duration-300">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Core Expertise</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-neon-cyan to-transparent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
             {[
               { icon: Layers, title: "Full-Stack Web Development", desc: "Seamless integration of Frontend & Backend systems." },
               { icon: Code, title: "API Design & System Architecture", desc: "RESTful & GraphQL APIs built for scale." },
               { icon: Zap, title: "AI-Powered Application Development", desc: "Integrating LLMs and ML models into functional products." },
               { icon: Database, title: "Database Design & Performance", desc: "Complex schema design & performance optimization." },
               { icon: Cloud, title: "Cloud Deployment & Production", desc: "CI/CD pipelines, AWS/Vercel, and Docker containerization." },
               { icon: Rocket, title: "Startup-Focused Product Engineering", desc: "Rapid execution with long-term maintainability." },
             ].map((skill, i) => (
               <div key={i} className="glass-panel p-6 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors group border-l-2 border-l-transparent hover:border-l-neon-purple">
                 <skill.icon className="w-8 h-8 text-gray-400 group-hover:text-neon-cyan transition-colors mb-4" />
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{skill.title}</h3>
                 <p className="text-sm text-gray-500 dark:text-gray-400">{skill.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* --- SELECTED PROJECTS --- */}
      <section className="py-24 bg-gray-50 dark:bg-dark-900 relative border-t border-black/5 dark:border-white/5 transition-colors duration-300">
        <div className="absolute left-0 top-1/4 w-full h-1/2 bg-gradient-to-r from-neon-blue/5 via-transparent to-neon-purple/5 pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 bg-neon-purple rounded-full animate-pulse" />
                <span className="text-neon-purple font-mono text-xs tracking-wider">PORTFOLIO HIGHLIGHTS</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">Selected Projects</h2>
              <p className="text-gray-500 dark:text-gray-400 mt-2 max-w-lg">
                Here are a few projects that reflect how I think about engineering, scalability, and real-world usage.
              </p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center gap-2 text-sm font-mono text-neon-cyan hover:text-gray-900 dark:hover:text-white transition-colors border-b border-neon-cyan hover:border-gray-900 dark:hover:border-white pb-0.5">
              VIEW_ALL_WORK <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/projects" className="inline-flex items-center gap-2 text-neon-cyan hover:text-gray-900 dark:hover:text-white transition-colors">
              View All Projects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS (CAROUSEL) --- */}
      <section className="py-24 bg-gray-100 dark:bg-dark-800 relative transition-colors duration-300 overflow-hidden">
        <div className="absolute inset-0 opacity-10 dark:opacity-20 bg-[linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000),linear-gradient(45deg,#000_25%,transparent_25%,transparent_75%,#000_75%,#000)] bg-[length:30px_30px] bg-[position:0_0,15px_15px] dark:bg-[linear-gradient(45deg,#fff_25%,transparent_25%,transparent_75%,#fff_75%,#fff),linear-gradient(45deg,#fff_25%,transparent_25%,transparent_75%,#fff_75%,#fff)]" />
        <div className="absolute inset-0 bg-gray-100/90 dark:bg-dark-800/90" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Client Testimonials</h2>
            <p className="text-gray-500 dark:text-gray-400">Feedback from people I've worked with</p>
          </div>

          <div className="max-w-5xl mx-auto relative">
             {/* Nav Buttons (Desktop) */}
             <div className="absolute top-1/2 -left-12 -translate-y-1/2 hidden md:block z-20">
               <button 
                 onClick={handlePrevTestimonial}
                 className="p-3 rounded-full bg-white/10 hover:bg-neon-cyan hover:text-black text-gray-500 dark:text-gray-400 transition-all border border-gray-300 dark:border-white/10"
               >
                 <ChevronLeft className="w-6 h-6" />
               </button>
             </div>
             <div className="absolute top-1/2 -right-12 -translate-y-1/2 hidden md:block z-20">
               <button 
                 onClick={handleNextTestimonial}
                 className="p-3 rounded-full bg-white/10 hover:bg-neon-cyan hover:text-black text-gray-500 dark:text-gray-400 transition-all border border-gray-300 dark:border-white/10"
               >
                 <ChevronRight className="w-6 h-6" />
               </button>
             </div>

             {/* Carousel Card */}
             <div className="relative overflow-hidden min-h-[300px] flex items-center justify-center">
                 <div 
                   key={currentTestimonialIndex}
                   className="w-full max-w-3xl glass-panel p-8 md:p-12 rounded-2xl relative bg-white/40 dark:bg-white/5 animate-fade-in mx-4 md:mx-0"
                   onMouseEnter={() => setIsAutoPlaying(false)}
                   onMouseLeave={() => setIsAutoPlaying(true)}
                 >
                    <Quote className="w-12 h-12 text-neon-cyan/20 absolute top-6 right-6" />
                    
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
                       <div className="flex-shrink-0">
                         <div className="relative">
                           <div className="absolute inset-0 bg-neon-cyan rounded-full blur-md opacity-40"></div>
                           <img 
                             src={currentTestimonial.avatar} 
                             alt={currentTestimonial.name} 
                             className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-neon-cyan/50 relative z-10 object-cover"
                           />
                         </div>
                       </div>
                       
                       <div className="flex-grow text-center md:text-left">
                          <p className="text-xl md:text-2xl text-gray-800 dark:text-gray-200 mb-6 italic leading-relaxed font-light">
                            "{currentTestimonial.content}"
                          </p>
                          <div>
                            <h4 className="font-bold text-gray-900 dark:text-white text-lg">{currentTestimonial.name}</h4>
                            <p className="text-neon-purple font-mono text-sm">{currentTestimonial.role}</p>
                          </div>
                       </div>
                    </div>
                 </div>
             </div>
             
             {/* Indicators */}
             <div className="flex justify-center gap-3 mt-8">
               {TESTIMONIALS.map((_, idx) => (
                 <button 
                   key={idx} 
                   onClick={() => {
                     setCurrentTestimonialIndex(idx);
                     setIsAutoPlaying(false);
                   }}
                   className={`h-2 rounded-full transition-all duration-300 ${
                     idx === currentTestimonialIndex 
                       ? 'w-8 bg-neon-cyan' 
                       : 'w-2 bg-gray-400 dark:bg-gray-600 hover:bg-gray-500 dark:hover:bg-gray-400'
                   }`}
                   aria-label={`Go to testimonial ${idx + 1}`}
                 />
               ))}
             </div>

             {/* Mobile Nav Buttons (Below) */}
             <div className="flex justify-between items-center mt-6 md:hidden px-4">
                 <button 
                   onClick={handlePrevTestimonial}
                   className="p-2 rounded-full bg-white/10 text-gray-500 dark:text-gray-400 border border-gray-300 dark:border-white/10"
                 >
                   <ChevronLeft className="w-5 h-5" />
                 </button>
                 <button 
                   onClick={handleNextTestimonial}
                   className="p-2 rounded-full bg-white/10 text-gray-500 dark:text-gray-400 border border-gray-300 dark:border-white/10"
                 >
                   <ChevronRight className="w-5 h-5" />
                 </button>
             </div>
          </div>
        </div>
      </section>

      {/* --- HOW I WORK --- */}
      <section className="py-24 bg-gray-50 dark:bg-dark-800 relative overflow-hidden transition-colors duration-300">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">How I Work</h2>
               <div className="h-1.5 w-24 bg-neon-cyan mb-8" />
               <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
                 <p>
                   I approach software like a business asset, not just code. That means <span className="text-gray-900 dark:text-white font-medium">clear requirements, thoughtful architecture, and systems designed to evolve</span> without breaking.
                 </p>
                 <p>
                   I optimize for long-term maintainability, not short-term hacks.
                 </p>
               </div>
               
               <div className="mt-8 flex gap-4">
                 <div className="px-4 py-2 bg-black/5 dark:bg-white/5 rounded border border-black/10 dark:border-white/10 text-sm font-mono text-neon-purple">
                   #CleanCode
                 </div>
                 <div className="px-4 py-2 bg-black/5 dark:bg-white/5 rounded border border-black/10 dark:border-white/10 text-sm font-mono text-neon-cyan">
                   #Scalability
                 </div>
                 <div className="px-4 py-2 bg-black/5 dark:bg-white/5 rounded border border-black/10 dark:border-white/10 text-sm font-mono text-gray-900 dark:text-white">
                   #UserCentric
                 </div>
               </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple blur-[100px] opacity-20" />
              <div className="glass-panel p-8 rounded-2xl border-t border-black/10 dark:border-white/10 relative">
                 <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">About Me</h3>
                 <p className="text-gray-600 dark:text-gray-400 mb-6">
                   I am a software developer with a strong interest in building products at the intersection of technology, scale, and business. I enjoy solving hard problems, learning fast, and turning ideas into working systems.
                 </p>
                 <Link to="/about" className="inline-flex items-center gap-2 text-neon-cyan hover:text-gray-900 dark:hover:text-white transition-colors font-bold group">
                   Learn more about me 
                   <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FINAL CTA --- */}
      <section className="py-32 bg-gray-50 dark:bg-dark-900 relative border-t border-black/5 dark:border-white/5 overflow-hidden transition-colors duration-300">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6 tracking-tight">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-purple-600 dark:to-white">Real</span>
          </h2>
          <p className="text-xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto mb-12">
            If you are working on a product, startup, or idea that needs strong engineering execution, let’s talk.
          </p>
          
          <Link 
            to="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-gray-900 dark:bg-white text-white dark:text-black font-bold text-lg rounded-full hover:bg-neon-cyan dark:hover:bg-neon-cyan transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(0,0,0,0.1)] dark:shadow-[0_0_30px_rgba(255,255,255,0.2)]"
          >
            Get In Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;