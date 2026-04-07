import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import WhatsAppButton from '../ui/WhatsAppButton';
import { useScrollToTop } from '../../hooks/useScrollToTop';

export default function Layout() {
  useScrollToTop();

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Background image with blur */}
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/bg.webp')",
          filter: 'blur(12px)',
          transform: 'scale(1.1)',
        }}
      />
      {/* White overlay */}
      <div className="fixed inset-0 -z-10 bg-white/70" />

      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
