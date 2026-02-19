import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Calendar, Globe, Zap, Shield } from 'lucide-react';
const metrics = [
{
  icon: Calendar,
  value: '2009',
  label: 'Since',
  sub: 'Founded'
},
{
  icon: Globe,
  value: 'Global',
  label: 'Projects',
  sub: 'Worldwide'
},
{
  icon: Zap,
  value: 'PV & Industrial',
  label: 'Solutions',
  sub: 'Expertise'
},
{
  icon: Shield,
  value: 'Trusted',
  label: 'Partner',
  sub: 'ISO Certified'
}];

function MetricCard({ icon: Icon, value, label, sub, delay }: any) {
  const ref = useRef(null);
  const inView = useInView(ref, {
    once: true,
    margin: '-50px'
  });
  const [count, setCount] = useState(0);
  // Simple count-up effect for numbers (if value is a number string)
  useEffect(() => {
    if (inView && !isNaN(parseInt(value))) {
      const target = parseInt(value);
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / target));
      let current = 0;
      const timer = setInterval(
        () => {
          current += 1;
          setCount(current);
          if (current >= target) clearInterval(timer);
        },
        stepTime > 0 ? stepTime : 10
      );
      return () => clearInterval(timer);
    }
  }, [inView, value]);
  return (
    <motion.div
      ref={ref}
      initial={{
        opacity: 0,
        y: 30
      }}
      animate={
      inView ?
      {
        opacity: 1,
        y: 0
      } :
      {}
      }
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      whileHover={{
        y: -5,
        boxShadow: '0 20px 40px -10px rgba(232,25,75,0.1)'
      }}
      className="p-6 bg-white border border-gray-100 rounded-sm shadow-sm hover:border-[#e8194b]/30 transition-all duration-300 group relative overflow-hidden">

      <div className="absolute top-0 left-0 w-1 h-0 bg-[#e8194b] group-hover:h-full transition-all duration-300" />
      <Icon className="w-8 h-8 text-[#e8194b] mb-4 group-hover:scale-110 transition-transform duration-300" />
      <div className="text-3xl font-bold text-[#1a1d2e] font-barlow mb-1">
        {value}
      </div>
      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider">
        {label}
      </div>
      <div className="text-[10px] text-gray-300 uppercase tracking-widest mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {sub}
      </div>
    </motion.div>);

}
export function About() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [100, -100]);
  return (
    <section
      id="about"
      ref={containerRef}
      className="py-32 bg-[#f8f9fa] overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left: Text */}
          <motion.div
            initial={{
              opacity: 0,
              x: -40
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true,
              margin: '-100px'
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <div className="section-label">About Us</div>
            <h2 className="text-5xl md:text-6xl font-bold text-[#1a1d2e] mb-8 font-barlow uppercase leading-[0.9]">
              Built on Global Energy
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8194b] to-[#ff4d7d]">
                Expertise From India
              </span>
            </h2>
            <div className="space-y-6 text-gray-500 text-lg leading-relaxed font-light">
              <p>
                Encotec Energy (India) Pvt. Ltd. was founded in 2009 and is
                based in Noida, India. We are a premier service provider to the
                energy sector with global operations.
              </p>
              <p>
                We deliver comprehensive solutions ranging from photovoltaic
                system design and supply to operation & maintenance of energy
                facilities and trading of power plant spare parts. Our
                engineering DNA drives everything we do.
              </p>
            </div>

            <motion.a
              href="#services"
              className="inline-flex items-center gap-2 text-[#e8194b] font-bold text-sm uppercase tracking-wider mt-8 group"
              whileHover={{
                x: 5
              }}>

              Learn More{' '}
              <span className="group-hover:translate-x-1 transition-transform">
                →
              </span>
            </motion.a>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-5 mt-12">
              {metrics.map((m, i) =>
              <MetricCard key={i} {...m} delay={i * 0.1} />
              )}
            </div>
          </motion.div>

          {/* Right: Image */}
          <motion.div
            style={{
              y: yImg
            }}
            className="relative hidden lg:block">

            <div className="relative h-[640px] w-full rounded-sm overflow-hidden shadow-2xl shadow-gray-200">
              <img
                src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop"
                alt="Engineering team"
                className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d2e]/40 to-transparent" />

              {/* Decorative Elements */}
              <div className="absolute top-8 right-8 w-24 h-24 border-t-2 border-r-2 border-white/30" />
              <div className="absolute bottom-8 left-8 w-24 h-24 border-b-2 border-l-2 border-white/30" />
            </div>

            {/* Accent border */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#e8194b]/10 rounded-sm -z-10" />
          </motion.div>
        </div>
      </div>
    </section>);

}