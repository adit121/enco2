import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { Button } from './ui/Button';
const EASE = [0.22, 1, 0.36, 1] as const;
export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 0.95]);
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">

      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.4, 0.6, 0.4],
            rotate: [0, 5, 0]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear'
          }}
          className="absolute top-[-10%] right-[-5%] w-[800px] h-[800px] bg-red-50/50 rounded-full blur-[120px]" />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, -5, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
            delay: 2
          }}
          className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-50/50 rounded-full blur-[100px]" />

        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <motion.div
        style={{
          y,
          opacity,
          scale
        }}
        className="relative z-10 max-w-7xl mx-auto px-6 w-full">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text Content */}
          <div className="relative z-20">
            <motion.div
              initial={{
                opacity: 0,
                x: -20
              }}
              animate={{
                opacity: 1,
                x: 0
              }}
              transition={{
                duration: 0.8,
                delay: 0.2,
                ease: EASE
              }}
              className="section-label">

              Global Engineering Consultancy
            </motion.div>

            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] text-[#1a1d2e] mb-8 font-barlow uppercase tracking-tight">
              <div className="overflow-hidden">
                <motion.div
                  initial={{
                    y: '100%'
                  }}
                  animate={{
                    y: 0
                  }}
                  transition={{
                    duration: 1,
                    ease: EASE,
                    delay: 0.3
                  }}>

                  Engineering
                </motion.div>
              </div>
              <div className="overflow-hidden">
                <motion.div
                  initial={{
                    y: '100%'
                  }}
                  animate={{
                    y: 0
                  }}
                  transition={{
                    duration: 1,
                    ease: EASE,
                    delay: 0.45
                  }}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8194b] to-[#ff4d7d]">

                  High-Performance
                </motion.div>
              </div>
              <div className="overflow-hidden">
                <motion.div
                  initial={{
                    y: '100%'
                  }}
                  animate={{
                    y: 0
                  }}
                  transition={{
                    duration: 1,
                    ease: EASE,
                    delay: 0.6
                  }}>

                  Energy Systems
                </motion.div>
              </div>
            </h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.8,
                delay: 0.8,
                ease: EASE
              }}
              className="text-gray-500 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-light">

              Powering solutions in renewable & conventional energy. Precision
              engineering for the world's most demanding infrastructure
              projects.
            </motion.p>

            {/* Service Tags */}
            <motion.div
              initial={{
                opacity: 0
              }}
              animate={{
                opacity: 1
              }}
              transition={{
                duration: 0.8,
                delay: 1
              }}
              className="flex flex-wrap gap-3 mb-12">

              {['Design', 'Supply', 'Operation & Maintenance', 'Trading'].map(
                (tag, i) =>
                <motion.span
                  key={tag}
                  initial={{
                    opacity: 0,
                    scale: 0.9
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                  transition={{
                    delay: 1 + i * 0.1
                  }}
                  className="px-4 py-1.5 text-xs font-bold tracking-wider uppercase text-gray-500 border border-gray-200 bg-white hover:border-[#e8194b] hover:text-[#e8194b] hover:shadow-lg hover:shadow-red-500/10 transition-all cursor-default rounded-sm">

                    {tag}
                  </motion.span>

              )}
            </motion.div>

            {/* CTAs */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                duration: 0.8,
                delay: 1.2,
                ease: EASE
              }}
              className="flex flex-wrap gap-4">

              <Button href="#services" withArrow>
                Our Services
              </Button>
              <Button href="#projects" variant="outline">
                Our References
              </Button>
            </motion.div>
          </div>

          {/* Right: Visual */}
          <motion.div
            initial={{
              opacity: 0,
              x: 50,
              scale: 0.95
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1
            }}
            transition={{
              duration: 1.2,
              ease: EASE,
              delay: 0.6
            }}
            className="relative hidden lg:block">

            <div className="relative w-full h-[600px]">
              {/* Main Image */}
              <div className="absolute inset-0 rounded-sm overflow-hidden shadow-2xl shadow-gray-200/50">
                <img
                  src="https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=2070&auto=format&fit=crop"
                  alt="Energy Infrastructure"
                  className="w-full h-full object-cover scale-105" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1d2e]/60 via-transparent to-transparent" />

                {/* Overlay Grid */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
              </div>

              {/* Floating Stat Card 1 */}
              <motion.div
                initial={{
                  opacity: 0,
                  y: 40
                }}
                animate={{
                  opacity: 1,
                  y: 0
                }}
                transition={{
                  delay: 1.4,
                  duration: 0.8,
                  ease: EASE
                }}
                className="absolute bottom-12 -left-12 bg-white p-6 shadow-xl shadow-gray-200/50 border-l-4 border-[#e8194b] max-w-[240px]">

                <div className="text-4xl font-bold text-[#1a1d2e] font-barlow mb-1">
                  150+
                </div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                  Projects Delivered
                </div>
                <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{
                      width: 0
                    }}
                    animate={{
                      width: '85%'
                    }}
                    transition={{
                      delay: 1.8,
                      duration: 1.5,
                      ease: 'circOut'
                    }}
                    className="h-full bg-[#e8194b]" />

                </div>
              </motion.div>

              {/* Floating Stat Card 2 */}
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.8
                }}
                animate={{
                  opacity: 1,
                  scale: 1
                }}
                transition={{
                  delay: 1.6,
                  duration: 0.8,
                  ease: EASE
                }}
                className="absolute -top-6 -right-6 bg-[#1a1d2e] text-white p-6 shadow-2xl shadow-black/20">

                <div className="text-3xl font-bold font-barlow mb-1">40+</div>
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">
                  Countries Served
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0,
          y: -20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          delay: 2,
          duration: 1,
          repeat: Infinity,
          repeatType: 'reverse',
          repeatDelay: 0.5
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 cursor-pointer hover:text-[#e8194b] transition-colors"
        onClick={() =>
        document.getElementById('about')?.scrollIntoView({
          behavior: 'smooth'
        })
        }>

        <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>);

}