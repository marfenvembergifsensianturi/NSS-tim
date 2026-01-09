"use client";
import { MapPin, Phone } from 'lucide-react';
import { COMPANY_DATA } from '@/lib/constants';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleWhatsAppChat = (e: React.FormEvent) => {
    e.preventDefault();
    const chatMsg = `Halo NSS Logistics,\n\nNama: ${formData.name}\nNo. Telp: ${formData.phone}\nKebutuhan: ${formData.message}\n\nSaya menunggu respon dari tim NSS. Terima kasih.`;
    
    const waUrl = `https://wa.me/${COMPANY_DATA.phone}?text=${encodeURIComponent(chatMsg)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* SISI KIRI: INFORMASI TEKS */}
          <div className="lg:w-1/2 space-y-8 text-left">
            <h4 className="text-blue-600 font-bold tracking-[0.2em] text-4xl uppercase">
              HUBUNGI KAMI
            </h4>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tighter uppercase">
              Mari Diskusikan <br/> Kebutuhan <br/> Logistik Anda
            </h2>
            
            <p className="text-gray-500 text-lg font-medium max-w-md leading-relaxed">
              Tim kami siap membantu memberikan solusi terbaik untuk pengiriman kargo Anda.
            </p>

            <div className="space-y-6 pt-4">
              <div className="flex items-start gap-5 p-6 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
                <MapPin className="text-blue-600 mt-1" size={34} />
                <div>
                  <p className="font-bold text-lg mb-0.5 uppercase tracking-tight text-slate-900">Alamat Kantor</p>
                  <p className="text-gray-600 leading-relaxed font-medium text-xl">{COMPANY_DATA.address}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-5 p-6 bg-slate-50 rounded-3xl border border-slate-100 shadow-sm">
                <Phone className="text-blue-600" size={24} />
                <div>
                  <p className="font-bold text-lg mb-0.5 uppercase tracking-tight text-slate-900">Telepon</p>
                  <p className="text-gray-600 font-medium text-xl">0812 1234 5678 (Senin - Jumat, 08:00 - 17:00)</p>
                </div>
              </div>
            </div>
          </div>

          {/* SISI KANAN: FORM WA */}
          <div className="lg:w-1/2 w-full bg-white p-8 md:p-12 rounded-[3rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100">
            <form onSubmit={handleWhatsAppChat} className="space-y-5">
              <div>
                <label className="block text-[15px] font-extrabold text-slate-500 mb-2 ml-1 uppercase tracking-[0.1em]">Nama Lengkap</label>
                <input 
                  type="text" 
                  placeholder="Masukkan nama Anda" 
                  required 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium transition-all" 
                />
              </div>

              <div>
                <label className="block text-[15px] font-extrabold text-slate-500 mb-2 ml-1 uppercase tracking-[0.1em]">Nomor Telepon (WhatsApp)</label>
                <input 
                  type="text" 
                  placeholder="Contoh: 0812..." 
                  required 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium transition-all" 
                />
              </div>

              <div>
                <label className="block text-[15px] font-extrabold text-slate-500 mb-2 ml-1 uppercase tracking-[0.1em]">Pesan / Kebutuhan</label>
                <textarea 
                  rows={4} 
                  placeholder="Jelaskan kebutuhan pengiriman kargo Anda..." 
                  required 
                  onChange={(e) => setFormData({...formData, message: e.target.value})} 
                  className="w-full p-4 bg-gray-50 rounded-xl border-none ring-1 ring-gray-200 focus:ring-2 focus:ring-blue-600 outline-none text-sm font-medium transition-all" 
                />
              </div>

              <button 
                type="submit" 
                className="w-full bg-[#1e3a8a] text-white py-4 px-6 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-900 transition-all uppercase tracking-widest active:scale-95 mt-2"
              >
                Kirim Pesan Sekarang
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}