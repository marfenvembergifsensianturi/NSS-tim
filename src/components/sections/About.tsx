"use client";
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h4 className="text-blue-600 font-bold uppercase text-3xl mb-4">Tentang Kami</h4>
          <h2 className="text-4xl font-black text-slate-900 mb-6">Mitra Strategis Logistik Anda</h2>
          <p className="text-slate-600 mb-8 font-medium text-xl">PT. NAIBAHO SIAHAAN SEJAHTERA berspesialisasi dalam penyediaan armada truk Shacman yang tangguh.</p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-slate-50 rounded-2xl">
              <h3 className="font-bold mb-2 text-2xl">👁️ Visi</h3>
              <p className="text-slate text-slate-500 italic">Menjadi perusahaan ekspedisi terpercaya, andal, dan profesional.</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-2xl">
              <h3 className="font-bold mb-2 text-2xl">🎯 Misi</h3>
              <p className="text-slate text-slate-500 italic">Mengutamakan layanan transportasi unggul dan standar K3.</p>
            </div>
          </div>
        </div>
        <img src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070" className="rounded-3xl shadow-xl" alt="About" />
      </div>
    </section>
  );
}