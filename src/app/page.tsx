import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Leadership from '@/components/sections/Leadership'; // Impor di sini
import Advantages from '@/components/sections/Advantages';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Leadership /> {/* Pasang di antara Services dan Advantages/Contact */}
      <Advantages />
      <Contact />
      <Footer />
    </main>
  );
}