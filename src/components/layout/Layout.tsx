import { Outlet, useLocation } from 'react-router';
import { academyPreviewEnabled } from '../../features/academy/preview';
import { sportsPreviewEnabled } from '../../features/sports/preview';
import Header from './Header';
import Footer from './Footer';
import AIChatbot from './AIChatbot';
import { MessageCircle } from 'lucide-react';

function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      <a
        href="https://wa.me/4915238060473"
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

export default function Layout() {
  const { pathname } = useLocation();
  const isAcademy = academyPreviewEnabled && /^\/akademie\/?$/.test(pathname);
  const isSports = sportsPreviewEnabled && /^\/training\/movin-sports\/?$/.test(pathname);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow pt-[80px]">
        <Outlet />
      </main>
      <Footer sportsInquiry={isSports} />
      {!isAcademy && <FloatingCTA />}
      {!isAcademy && <AIChatbot />}
    </div>
  );
}
