import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { NAV_ITEMS, SOCIAL_LINKS, USER_INFO } from '../constants';
import { useTheme } from '../context/ThemeContext';
import wisdomLogo from '../context/wisdom.png';

const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${clientX}px, ${clientY}px)`;
      }
      if (outlineRef.current) {
        outlineRef.current.animate({
          transform: `translate(${clientX}px, ${clientY}px)`
        }, { duration: 500, fill: 'forwards' });
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, []);

  return (
    <div className="custom-cursor fixed inset-0 pointer-events-none z-[10000] mix-blend-difference">
      <div
        ref={dotRef}
        className="absolute w-2 h-2 bg-neon-cyan rounded-full -translate-x-1/2 -translate-y-1/2 will-change-transform"
      />
      <div
        ref={outlineRef}
        className="absolute w-8 h-8 border border-neon-cyan/50 rounded-full -translate-x-1/2 -translate-y-1/2 will-change-transform transition-all duration-300"
      />
    </div>
  );
};

const Logo = ({ className }: { className?: string }) => {
  // Using an image logo as requested. 
  // Ideally, this should be an SVG component for better dark mode handling,
  // but we will use the image file assuming it is available at /logo.png
  return (
    <div className="flex items-center gap-2 group relative">
      {/* Glow effect behind logo */}
      <div className="absolute inset-0 bg-neon-cyan/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-full" />

      {/* 
        NOTE: Ensure 'logo.png' is placed in your public directory.
        For dark mode compatibility with a dark-text logo, we apply a brightness filter.
        If your logo has white text or is adaptive, you can remove the 'dark:brightness-0 dark:invert' class.
      */}
      <img
        src={wisdomLogo}
        alt="Wisdom Nuel"
        className={`relative z-10 object-contain transition-transform duration-500 group-hover:scale-105 dark:brightness-0 dark:invert ${className || "h-20 w-auto"}`}
      />
    </div>
  );
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-6 px-6 pointer-events-none">
      <nav className={`pointer-events-auto transition-all duration-500 ease-out ${scrolled
        ? 'glass-nav rounded-full py-2 px-6 md:px-8 mx-4 max-w-5xl w-full flex justify-between items-center'
        : 'bg-transparent w-full container mx-auto flex justify-between items-center py-2'
        }`}>

        <Link to="/" className="flex items-center gap-2 group select-none">
          <Logo />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-300 rounded-full ${location.pathname === item.path
                ? 'text-gray-900 dark:text-white'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                }`}
            >
              {location.pathname === item.path && (
                <span className="absolute inset-0 bg-black/5 dark:bg-white/10 rounded-full -z-10" />
              )}
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:text-neon-cyan dark:hover:text-neon-cyan transition-colors hover:bg-black/5 dark:hover:bg-white/5"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <a
            href={USER_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-1.5 rounded-full border text-xs font-semibold transition-all duration-300 ${scrolled
              ? 'border-gray-300 dark:border-white/20 text-gray-900 dark:text-white hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black'
              : 'border-neon-cyan/30 text-neon-cyan hover:bg-neon-cyan hover:text-black hover:shadow-[0_0_20px_rgba(0,243,255,0.4)]'
              }`}
          >
            GITHUB
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-900 dark:text-white pointer-events-auto"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button
            className="text-gray-900 dark:text-white pointer-events-auto"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-gray-50/95 dark:bg-dark-900/95 backdrop-blur-xl z-40 transition-all duration-300 md:hidden flex flex-col items-center justify-center space-y-8 pointer-events-auto ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`text-2xl font-bold tracking-wider ${location.pathname === item.path ? 'text-neon-cyan' : 'text-gray-500 dark:text-gray-400'}`}
            onClick={() => setIsOpen(false)}
          >
            {item.label.toUpperCase()}
          </Link>
        ))}
        <button
          className="absolute top-8 right-8 text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          onClick={() => setIsOpen(false)}
        >
          <X className="w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-dark-900 border-t border-black/5 dark:border-white/5 py-12 relative z-10 overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,243,255,0.03)_0%,_transparent_70%)]" />

      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div className="flex flex-col items-center md:items-start">
          <Logo className="h-32 w-auto" />
        </div>

        <div className="flex space-x-6">
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-neon-cyan transition-all transform hover:scale-110 duration-300 hover:shadow-[0_0_15px_rgba(0,243,255,0.3)] rounded-full p-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10"
            >
              <link.icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        <div className="text-gray-500 dark:text-gray-700 text-xs font-mono">
          © {new Date().getFullYear()} [WN] SYSTEM
        </div>
      </div>
    </footer>
  );
};

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-dark-900 text-gray-900 dark:text-white selection:bg-neon-cyan selection:text-black cursor-none transition-colors duration-300">
      <div className="scanlines" />
      <CustomCursor />
      <Navbar />
      <main className="flex-grow pt-24 relative">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;