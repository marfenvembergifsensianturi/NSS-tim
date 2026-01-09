"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-slate-900">
      {/* BAGIAN BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/50 z-10" /> 
        
        <img 
          src="/Sachman.jpg" 
          alt="Armada PT. Naibaho Siahaan Sejahtera"
          className="w-full h-full object-cover object-top transition-transform duration-1000"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-black text-white leading-none mb-6 uppercase tracking-tighter">
            SOLUSI <br /> 
            <span className="text-blue-500">TRANSPORTASI</span>
          </h1>
          <p className="text-gray-200 max-w-xl text-2xl md:text-xl mb-10 font-medium leading-relaxed">
            Spesialis armada truk Shacman untuk kebutuhan pengangkatan material dan kargo proyek dengan standar keamanan tinggi.
          </p>
          <div className="flex gap-4">
            <Link 
              href="#contact" 
              className="bg-[#f59e0b] hover:bg-orange-500 text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg shadow-orange-900/20 active:scale-95 uppercase tracking-wider"
            >
              Hubungi Kami
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}