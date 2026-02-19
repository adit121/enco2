import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sun, Settings, Package } from 'lucide-react';
const services = [
{
  title: 'Design & Supply of PV Systems',
  description:
  'We engineer and deliver photovoltaic systems planned for performance and reliability, covering feasibility, design, and supply of EPC solutions.',
  icon: Sun,
  image:
  'https://images.unsplash.com/photo-1508514177221-188b1cf2f26f?q=80&w=2070&auto=format&fit=crop'
},
{
  title: 'Operation & Maintenance',
  description:
  'Our experienced team manages the operation and maintenance of energy plants, including preventive maintenance, troubleshooting, monitoring, diagnostics, and performance optimization.',
  icon: Settings,
  image:
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop'
},
{
  title: 'Trading — Spare Parts',
  description:
  'We support strategic sourcing and supply of Chinese power plant spare parts with quality and logistical precision for industrial clients.',
  icon: Package,
  image:
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop'
}];

export function Services() {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <section id="services" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="flex flex-col items-center">

            <div className="section-label justify-center">Our Expertise</div>
            <h2 className="text-5xl md:text-6xl font-bold text-[#1a1d2e] font-barlow uppercase tracking-tight">
              Engineering Services
            </h2>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, i) =>
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: 40
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.15,
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1]
            }}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            className="group bg-white border border-gray-100 rounded-sm overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-2">

              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d2e]/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

                <div className="absolute top-6 left-6 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-sm flex items-center justify-center shadow-lg group-hover:bg-[#e8194b] group-hover:text-white transition-colors duration-300">
                  <service.icon className="w-6 h-6 text-[#1a1d2e] group-hover:text-white transition-colors duration-300" />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 relative">
                <h3 className="text-2xl font-bold text-[#1a1d2e] mb-4 font-barlow uppercase group-hover:text-[#e8194b] transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-8 font-light">
                  {service.description}
                </p>

                <div className="flex items-center gap-3 text-[#1a1d2e] font-bold text-xs uppercase tracking-widest group-hover:text-[#e8194b] transition-colors">
                  <span>Explore Service</span>
                  <div className="w-8 h-[1px] bg-gray-300 group-hover:bg-[#e8194b] transition-colors" />
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </div>

                {/* Bottom accent */}
                <div className="absolute bottom-0 left-0 w-0 h-[3px] bg-[#e8194b] group-hover:w-full transition-all duration-500 ease-out" />
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}