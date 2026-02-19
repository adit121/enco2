import React from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/Button';
export function CTABanner() {
  return (
    <section
      id="contact"
      className="relative py-32 overflow-hidden bg-[#1a1d2e]">

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="w-[800px] h-[800px] bg-[#e8194b]/20 rounded-full blur-[120px]" />

      </div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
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
          className="flex flex-col items-center mb-8">

          <div className="section-label justify-center">Start Your Project</div>
          <h2 className="text-5xl md:text-7xl font-bold text-white font-barlow uppercase leading-none tracking-tight mb-8">
            Looking for Reliable Energy
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#e8194b] to-[#ff4d7d]">
              Engineering Partners?
            </span>
          </h2>
        </motion.div>

        <motion.p
          initial={{
            opacity: 0
          }}
          whileInView={{
            opacity: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            delay: 0.2
          }}
          className="text-gray-400 text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">

          Partner with Encotec for precision engineering solutions that deliver
          results — on time, every time.
        </motion.p>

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
            delay: 0.4
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6">

          <Button variant="primary" withArrow className="w-full sm:w-auto">
            Talk to Our Experts
          </Button>
          <Button
            variant="outline"
            className="w-full sm:w-auto border-white/20 text-white hover:bg-white hover:text-[#1a1d2e]">

            Get a Project Quote
          </Button>
        </motion.div>
      </div>
    </section>);

}