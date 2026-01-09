"use client";
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, Users, Truck } from 'lucide-react';

const advantages = [
  { 
    icon: <Truck size={40} className="text-blue-600" />, 
    title: "Armada Shacman Prima", 
    desc: "Kami mengoperasikan unit truk Shacman bertenaga besar yang selalu dalam kondisi prima. Setiap armada menjalani pemeliharaan rutin yang ketat untuk menjamin kelancaran distribusi tanpa kendala teknis di lapangan." 
  },
  { 
    icon: <Users size={40} className="text-blue-600" />, 
    title: "Pengalaman & Keahlian", 
    desc: "Didukung oleh tim manajemen operasional profesional dan pengemudi yang memiliki jam terbang tinggi di berbagai medan. Kami menguasai teknik pengangkutan material berat dengan efisiensi waktu yang optimal." 
  },
  { 
    icon: <ShieldCheck size={40} className="text-blue-600" />, 
    title: "Safety First (K3)", 
    desc: "Keamanan adalah prioritas utama kami. Kami menerapkan standar Prosedur Keselamatan dan Kesehatan Kerja (K3) yang sangat ketat, mulai dari proses pemuatan hingga pembongkaran kargo untuk meminimalisir segala risiko." 
  },
  { 
    icon: <Clock size={40} className="text-blue-600" />, 
    title: "Layanan Responsif", 
    desc: "Kami memahami bahwa waktu adalah aset berharga dalam bisnis logistik. Tim kami berkomitmen penuh untuk memberikan respon cepat, komunikasi transparan, dan solusi instan demi kepuasan serta kepercayaan pelanggan." 
  }
];

export default function Advantages() {
  return (
    <section id="advantages" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header Section yang lebih tegas */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 uppercase tracking-tight">
            Mengapa Memilih NSS?
          </h2>
          <div className="h-1.5 w-32 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {advantages.map((item, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center group transition-all duration-300"
            >
              {/* Ikon yang lebih besar dan menonjol */}
              <div className="bg-blue-50 p-6 rounded-3xl mb-8 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              
              {/* Judul yang diperbesar (text-2xl) */}
              <h3 className="text-2xl font-black text-slate-900 mb-6 tracking-tight">
                {item.title}
              </h3>
              
              {/* Deskripsi yang lebih detail dan mudah dibaca */}
              <p className="text-gray-500 leading-relaxed text-base font-medium">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}