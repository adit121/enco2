import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
const projects = [
{
  id: 1,
  title: 'Erection, Testing & Commissioning',
  client: 'Guru Gobind Singh Super Thermal Power Project',
  category: 'Power Generation',
  tag: 'Thermal',
  image:
  'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2034&auto=format&fit=crop'
},
{
  id: 2,
  title: 'Overhauling Services',
  client: 'Nabha Power Limited (L&T Power)',
  category: 'O&M',
  tag: 'Maintenance',
  image:
  'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop'
},
{
  id: 3,
  title: '10 MWp Solar PV Power Plant',
  client: 'Installation & Commissioning',
  category: 'Renewable Energy',
  tag: 'Solar',
  image:
  'https://images.unsplash.com/photo-1508514177221-188b1cf2f26f?q=80&w=2070&auto=format&fit=crop'
},
{
  id: 4,
  title: 'Power Plant Spare Parts Supply',
  client: 'Coastal Energen Pvt. Ltd.',
  category: 'Trading',
  tag: 'Supply',
  image:
  'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop'
},
{
  id: 5,
  title: 'O&M Contract',
  client: '765/400 kV Sub-Station',
  category: 'O&M',
  tag: 'Grid',
  image:
  'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop'
},
{
  id: 6,
  title: 'Erection, Testing & Commissioning',
  client: 'Guru Gobind Singh Super Thermal Power Project',
  category: 'Power Generation',
  tag: 'Thermal',
  image:
  'https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop'
}];

export function ProjectHighlights() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  return (
    <section id="projects" className="py-32 bg-[#f8f9fa]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{
              opacity: 0,
              x: -20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}>

            <div className="section-label">Track Record</div>
            <h2 className="text-5xl md:text-6xl font-bold text-[#1a1d2e] font-barlow uppercase tracking-tight">
              Project Highlights
            </h2>
          </motion.div>
          <motion.a
            initial={{
              opacity: 0,
              x: 20
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            href="#"
            className="text-sm font-bold text-[#e8194b] uppercase tracking-wider border-b-2 border-[#e8194b] pb-1 hover:text-[#1a1d2e] hover:border-[#1a1d2e] transition-all">

            View All Projects
          </motion.a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) =>
          <motion.div
            key={project.id}
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: i * 0.1,
              duration: 0.5
            }}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`relative h-[320px] rounded-sm overflow-hidden cursor-pointer transition-all duration-500 group shadow-md hover:shadow-xl ${hoveredId && hoveredId !== project.id ? 'opacity-40 scale-[0.98] grayscale' : 'opacity-100 scale-100 grayscale-0'}`}>

              <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d2e] via-[#1a1d2e]/40 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Tag */}
              <div className="absolute top-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider rounded-full">
                {project.tag}
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex justify-between items-end">
                  <div className="transform transition-transform duration-500 group-hover:-translate-y-2">
                    <span className="text-[#e8194b] text-[10px] font-bold uppercase tracking-widest block mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-bold text-white font-barlow uppercase leading-tight mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-xs font-medium tracking-wide">
                      {project.client}
                    </p>
                  </div>
                  <div
                  className={`w-10 h-10 rounded-full bg-[#e8194b] flex items-center justify-center transition-all duration-500 transform ${hoveredId === project.id ? 'opacity-100 translate-y-0 rotate-45' : 'opacity-0 translate-y-4 rotate-0'}`}>

                    <ArrowUpRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>

              {/* Border reveal */}
              <div className="absolute inset-0 border-2 border-[#e8194b] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}