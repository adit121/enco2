import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/Button';
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { scrollY } = useScroll();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      // Active section detection
      const sections = ['home', 'about', 'services', 'why-encotec', 'projects'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navItems = [
  {
    name: 'About',
    id: 'about'
  },
  {
    name: 'Services',
    id: 'services'
  },
  {
    name: 'Why Encotec',
    id: 'why-encotec'
  },
  {
    name: 'References',
    id: 'projects'
  }];

  return (
    <motion.header
      initial={{
        y: -100,
        opacity: 0
      }}
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3 border-b border-gray-100' : 'bg-transparent py-6'}`}>

      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="group flex items-center gap-3">
          <div className="w-8 h-8 bg-[#e8194b] rounded-sm flex items-center justify-center shadow-lg shadow-red-500/20 transition-transform group-hover:scale-105">
            <span className="text-white font-bold text-sm font-barlow">E</span>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight text-[#1a1d2e] font-barlow uppercase leading-none">
              ENCOTEC
            </span>
            <span className="text-[9px] text-gray-400 uppercase tracking-widest leading-none mt-0.5 font-medium">
              Energy India Pvt. Ltd.
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-2 px-4 py-1 bg-gray-50 rounded-full border border-gray-100">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
              Since 2009
            </span>
          </div>

          <div className="h-6 w-[1px] bg-gray-200 mx-2"></div>

          {navItems.map((item) =>
          <a
            key={item.name}
            href={`#${item.id}`}
            className="relative text-sm font-medium text-gray-600 hover:text-[#1a1d2e] transition-colors py-2 group">

              {item.name}
              {activeSection === item.id &&
            <motion.div
              layoutId="activeNav"
              className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e8194b]"
              transition={{
                type: 'spring',
                stiffness: 380,
                damping: 30
              }} />

            }
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#e8194b] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          )}
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <Button
            href="#contact"
            variant="primary"
            className="px-6 py-2.5 text-xs">

            Contact Us
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-[#1a1d2e]"
          onClick={() => setMobileOpen(!mobileOpen)}>

          {mobileOpen ?
          <X className="w-6 h-6" /> :

          <Menu className="w-6 h-6" />
          }
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={
        mobileOpen ?
        {
          height: 'auto',
          opacity: 1
        } :
        {
          height: 0,
          opacity: 0
        }
        }
        className="md:hidden overflow-hidden bg-white border-b border-gray-100">

        <div className="px-6 py-6 space-y-4">
          {navItems.map((item) =>
          <a
            key={item.name}
            href={`#${item.id}`}
            className="block text-lg font-barlow font-bold text-[#1a1d2e] hover:text-[#e8194b]"
            onClick={() => setMobileOpen(false)}>

              {item.name}
            </a>
          )}
          <Button href="#contact" variant="primary" className="w-full mt-4">
            Contact Us
          </Button>
        </div>
      </motion.div>
    </motion.header>);

}