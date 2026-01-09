"use client";
import { MapPin, Phone, ShieldCheck, CheckCircle } from 'lucide-react';
import { COMPANY_DATA } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-[#020617] text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
          
          {/* KOLOM 1: LOGO & DESKRIPSI */}
          <div className="space-y-6">
            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-xl w-fit border border-white/10">
              <div className="bg-white p-2 rounded-lg">
                <img src="/logo-truck-icon.png" alt="NSS Icon" className="w-8 h-8 object-contain" />
              </div>
              <span className="text-xl font-black tracking-tighter">NSS</span>
            </div>
            <p className="text-gray-400 text-xl leading-relaxed max-w-sm">
              PT. Naibaho Siahaan Sejahtera adalah mitra strategis logistik terpercaya di Indonesia dengan armada Shacman unggulan.
            </p>
          </div>

          {/* KOLOM 2: KONTAK (YANG DIPERBESAR) */}
          <div className="space-y-8">
            <h4 className="text-blue-500 font-black tracking-[0.2em] text-xl uppercase border-b border-blue-500/20 pb-4 w-fit">
              KONTAK
            </h4>
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <MapPin className="text-blue-500 mt-1 shrink-0 transition-transform group-hover:scale-110" size={26} />
                <p className="text-gray-200 text-xl font leading-snug tracking-tight">
                  {COMPANY_DATA.address}
                </p>
              </div>
              <div className="flex items-center gap-6 group">
                <Phone className="text-blue-500 shrink-0 transition-transform group-hover:scale-110" size={26} />
                <p className="text-gray-200 text-xl font tracking-tighter">
                  0812 1234 5678
                </p>
              </div>
            </div>
          </div>

          {/* KOLOM 3: LEGALITAS */}
          <div className="space-y-8">
            <h4 className="text-blue-500 font-black tracking-[0.2em] text-xl uppercase border-b border-blue-500/20 pb-4 w-fit">
              LEGALITAS
            </h4>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-xl hover:bg-blue-600/20 transition-colors">
                <ShieldCheck className="text-blue-400" size={28} />
                <span className="font-black text-lg uppercase tracking-widest text-gray-200">K3 Certified</span>
              </div>
              <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-6 py-4 rounded-xl hover:bg-green-600/20 transition-colors">
                <CheckCircle className="text-green-400" size={28} />
                <span className="font-black text-lg uppercase tracking-widest text-gray-200">Resmi</span>
              </div>
            </div>
          </div>

        </div>

        {/* COPYRIGHT AREA */}
        <div className="mt-24 pt-10 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm font-bold tracking-[0.2em] uppercase">
            © 2026 PT. Naibaho Siahaan Sejahtera. ALL RIGHTS RESERVED.
          </p>
        </div>
      </div>
    </footer>
  );
}