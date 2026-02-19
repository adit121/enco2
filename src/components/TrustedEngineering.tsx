import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
const checklist = [
'Deep know-how in solar and conventional energy systems',
'Proven project execution across varied energy environments',
'On-site and remote O&M expertise',
'Global sourcing network for critical components'];

const partners = [
{
  name: 'Tata Power',
  abbr: 'TP'
},
{
  name: 'Adani Green',
  abbr: 'AG'
},
{
  name: 'Siemens Energy',
  abbr: 'SE'
},
{
  name: 'ABB Group',
  abbr: 'AB'
},
{
  name: 'Schneider Electric',
  abbr: 'SC'
},
{
  name: 'L&T Power',
  abbr: 'LT'
},
{
  name: 'NTPC Limited',
  abbr: 'NT'
},
{
  name: 'GE Vernova',
  abbr: 'GE'
}];

export function TrustedEngineering() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 150]);
  return (
    <>
      {/* ─── Trusted Engineering Section ─── */}
      <section
        ref={containerRef}
        id="why-encotec"
        className="relative overflow-hidden min-h-[800px] flex items-center">

        {/* Parallax background */}
        <motion.div
          style={{
            y: yBg
          }}
          className="absolute inset-0 z-0">

          <img
            src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2070&auto=format&fit=crop"
            alt="Energy landscape"
            className="w-full h-[120%] object-cover" />

          <div className="absolute inset-0 bg-[#1a1d2e]/80 backdrop-blur-[2px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-28 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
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
              once: true
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1]
            }}>

            <div className="section-label">Why Choose Encotec</div>
            <h2 className="text-5xl md:text-6xl font-bold text-white font-barlow uppercase leading-none mb-8">
              Trusted Engineering for{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8194b] to-[#ff4d7d]">
                Energy Sector Clients
              </span>
            </h2>
            <p className="text-gray-300 text-xl leading-relaxed font-light border-l-2 border-[#e8194b] pl-6">
              We combine technical precision with operational excellence to
              deliver value across the entire energy lifecycle.
            </p>
          </motion.div>

          {/* Right: Checklist */}
          <div className="space-y-4">
            {checklist.map((item, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: 40
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                delay: i * 0.15,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
              }}
              whileHover={{
                x: 10,
                backgroundColor: 'rgba(255,255,255,0.08)'
              }}
              className="flex items-center gap-6 bg-white/5 backdrop-blur-md border border-white/10 px-8 py-6 hover:border-[#e8194b]/50 transition-all duration-300 rounded-sm group cursor-default">

                <div className="w-8 h-8 rounded-full bg-[#e8194b]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e8194b] transition-colors duration-300">
                  <CheckCircle2 className="w-5 h-5 text-[#e8194b] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-white font-medium text-lg">{item}</span>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ─── Client / Partner Strip ─── */}
      <section className="py-20 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{
              opacity: 0,
              y: 16
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            className="text-center mb-12">

            <span className="text-xs font-bold tracking-[0.25em] text-gray-400 uppercase">
              Trusted by Leading Energy Companies
            </span>
          </motion.div>

          {/* Scrolling marquee */}
          <div className="relative overflow-hidden py-4">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

            <motion.div
              animate={{
                x: ['0%', '-50%']
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: 'linear'
              }}
              className="flex gap-12 w-max">

              {[...partners, ...partners, ...partners].map((p, i) =>
              <div
                key={i}
                className="flex items-center gap-4 opacity-50 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0 cursor-pointer">

                  <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-[#1a1d2e] font-bold text-sm font-barlow">
                      {p.abbr}
                    </span>
                  </div>
                  <span className="text-lg font-bold text-[#1a1d2e] font-barlow uppercase tracking-wide">
                    {p.name}
                  </span>
                </div>
              )}
            </motion.div>
          </div>

          {/* Stats row */}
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
            transition={{
              delay: 0.3
            }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-12 border-t border-gray-100">

            {[
            {
              value: '150+',
              label: 'Projects Delivered'
            },
            {
              value: '40+',
              label: 'Countries'
            },
            {
              value: '98%',
              label: 'On-Time Delivery'
            },
            {
              value: '500+',
              label: 'Engineers Worldwide'
            }].
            map((stat, i) =>
            <div key={i} className="text-center group">
                <div className="text-4xl font-bold text-[#1a1d2e] font-barlow mb-2 group-hover:text-[#e8194b] transition-colors">
                  {stat.value}
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>
    </>);

}