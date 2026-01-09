"use client";
import { motion } from 'framer-motion';
import { Truck, Box, Map as MapIcon, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { COMPANY_DATA } from '@/lib/constants';

export default function Services() {
  const icons = [<Truck size={32} key="1" />, <Box size={32} key="2" />, <MapIcon size={32} key="3" />];

  return (
    <section id="services" className="py-20 bg-slate-950 text-white">
      <div className="container mx-auto px-6">
        
        {/* HEADER LAYANAN - Diperbesar dan Jarak Dirapatkan */}
        <div className="text-center mb-12 space-y-2"> 
          <h2 className="text-4xl md:text-5xl font-black tracking-widest text-blue-500 uppercase">
            LAYANAN KAMI
          </h2>
          <div className="h-1.5 w-32 bg-blue-600 mx-auto rounded-full mb-4" />
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Kami menyediakan layanan komprehensif untuk mendukung operasional bisnis Anda.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {COMPANY_DATA.services.map((service, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/10 transition group"
            >
              <div className="text-blue-400 mb-8 group-hover:scale-110 transition duration-300">
                {icons[i] || <Truck size={32} />} 
              </div>
              
              <h3 className="text-2xl font-bold mb-4 tracking-tight">{service.title}</h3>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm">{service.desc}</p>
              
              <Link href="#contact" className="inline-flex items-center gap-2 text-blue-400 font-bold group-hover:text-blue-300 transition">
                Konsultasi Layanan <ChevronRight size={18} className="group-hover:translate-x-1 transition" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}