"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Leadership() {
  const leaders = [
    {
      name: "Hendra Faima, SE",
      role: "KOMISARIS",
      image: "/Hendra.jpeg",
      position: "object-[center_20%]" 
    },
    {
      name: "Bachtiar Naibaho",
      role: "DIREKTUR",
      image: "/Naibaho.jpeg",
      position: "object-center"
    }
  ];

  return (
    <section id="leadership" className="py-32 bg-[#020617] text-white overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 space-y-4"
        >
          <h4 className="text-blue-400 font-bold tracking-[0.4em] text-2xl uppercase">Struktur Organisasi</h4>
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">Dipimpin oleh Profesional</h2>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center gap-12 lg:gap-20">
          {leaders.map((leader, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              whileHover={{ y: -15 }}
              className="bg-white/5 border border-white/10 p-12 rounded-[4rem] w-full max-w-md backdrop-blur-xl group hover:border-blue-500/50 transition-all duration-700 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative w-56 h-56 mx-auto mb-10 overflow-hidden rounded-full border-8 border-white/5 group-hover:border-blue-500/30 transition-all duration-500 shadow-2xl">
                <Image 
                  src={leader.image}
                  alt={leader.name}
                  fill
                  className={`object-cover ${leader.position} transition-all duration-100 scale-110 group-hover:scale-100`}
                />
              </div>

              <h3 className="text-3xl font-bold mb-4 tracking-tight group-hover:text-blue-300 transition-colors uppercase">
                {leader.name}
              </h3>
              <div className="inline-block px-10 py-2.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-black tracking-[0.3em] uppercase border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg">
                {leader.role}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}