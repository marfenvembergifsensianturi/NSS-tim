"use client";
import Link from 'next/link';

export default function Navbar() {
  const links = [
    { name: 'Beranda', href: '#home' },
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Layanan', href: '#services' },
    { name: 'Organisasi', href: '#leadership' },
    { name: 'Keunggulan', href: '#advantages' },
    { name: 'Kontak', href: '#contact' },
  ];

  return (
    // Menambahkan h-20 (atau h-24) untuk mengunci tinggi Navbar agar tidak ikut melar
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-100 px-6 h-20 flex justify-between items-center shadow-sm">
      
      {/* KONTINER LOGO */}
      <Link href="#home" className="flex items-center gap-4 group cursor-pointer h-full">
        {/* Gambar Logo - h-16 adalah ukuran yang besar tapi tetap masuk di Navbar h-20 */}
        <img 
          src="/logo-nss.png" 
          alt="Logo NSS" 
          className="h-16 w-auto object-contain transition-transform group-hover:scale-105" 
        />
        
        {/* Teks Nama Perusahaan - Dibuat lebih ramping dengan tracking-tighter */}
        <div className="flex flex-col font-black uppercase leading-[0.8] tracking-tighter italic">
          <span className="text-[#FF0000] text-[16px] md:text-[20px]">Naibaho</span>
          <span className="text-[#0000FF] text-[16px] md:text-[20px]">Siahaan</span>
          <span className="text-[#2E8B57] text-[16px] md:text-[20px]">Sejahtera</span>
        </div>
      </Link>

      {/* NAVIGASI MENU */}
      <div className="hidden lg:flex gap-6 text-slate-700 font-bold text-[13px]">
        {links.map((link) => (
          <Link 
            key={link.name} 
            href={link.href} 
            className="hover:text-blue-700 transition-all uppercase tracking-wider relative group"
          >
            {link.name}
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-700 transition-all group-hover:w-full"></span>
          </Link>
        ))}
      </div>

      {/* TOMBOL HUBUNGI KAMI */}
      <Link 
        href="#contact" 
        className="bg-[#1e3a8a] text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-800 transition shadow-lg active:scale-95 shadow-blue-900/20 whitespace-nowrap"
      >
        Hubungi Kami
      </Link>
    </nav>
  );
}