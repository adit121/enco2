import React from 'react';
import { motion } from 'framer-motion';
import {
  Linkedin,
  Twitter,
  Instagram,
  MapPin,
  Mail,
  Phone,
  ArrowRight } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-[#0f1118] text-white pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-[#e8194b] rounded-sm flex items-center justify-center">
                <span className="text-white font-bold text-lg font-barlow">
                  E
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight font-barlow uppercase leading-none">
                  ENCOTEC
                </span>
                <span className="text-[10px] text-gray-500 uppercase tracking-widest leading-none mt-1">
                  Energy India Pvt. Ltd.
                </span>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm font-light">
              Engineering high-performance energy systems and supporting global
              energy infrastructure since 2009.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Instagram].map((Icon, i) =>
              <motion.a
                key={i}
                href="#"
                whileHover={{
                  y: -3
                }}
                className="w-10 h-10 rounded-sm bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#e8194b] transition-all">

                  <Icon className="w-4 h-4" />
                </motion.a>
              )}
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-2">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">
              Company
            </h4>
            <ul className="space-y-4">
              {['About Us', 'Careers', 'News', 'Partners', 'Legal'].map(
                (item) =>
                <li key={item}>
                    <a
                    href="#"
                    className="text-gray-500 hover:text-[#e8194b] transition-colors text-sm flex items-center gap-2 group">

                      <span className="w-0 group-hover:w-2 h-[1px] bg-[#e8194b] transition-all duration-300"></span>
                      {item}
                    </a>
                  </li>

              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">
              Services
            </h4>
            <ul className="space-y-4">
              {[
              'PV System Design',
              'EPC Solutions',
              'Operation & Maintenance',
              'Spare Parts Trading',
              'Performance Optimization'].
              map((item) =>
              <li key={item}>
                  <a
                  href="#"
                  className="text-gray-500 hover:text-[#e8194b] transition-colors text-sm flex items-center gap-2 group">

                    <span className="w-0 group-hover:w-2 h-[1px] bg-[#e8194b] transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">
              Contact Us
            </h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-400 text-sm group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e8194b] transition-colors">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="mt-1">
                  Encotec Energy (India) Pvt. Ltd., Noida, India
                </span>
              </li>
              <li className="flex items-center gap-4 text-gray-400 text-sm group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e8194b] transition-colors">
                  <Mail className="w-4 h-4 text-white" />
                </div>
                info@encotec.com
              </li>
              <li className="flex items-center gap-4 text-gray-400 text-sm group">
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 group-hover:bg-[#e8194b] transition-colors">
                  <Phone className="w-4 h-4 text-white" />
                </div>
                +91 120 000 0000
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs font-medium">
            © 2024 Encotec Energy (India) Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a
              href="#"
              className="text-gray-600 hover:text-white text-xs transition-colors font-medium">

              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-white text-xs transition-colors font-medium">

              Terms of Service
            </a>
            <a
              href="#"
              className="text-gray-600 hover:text-white text-xs transition-colors font-medium">

              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>);

}