import { Megaphone } from 'lucide-react';
import React from 'react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import AppRoutes from './routes/AppRoutes'; // <-- राउट्स इम्पोर्ट किए

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 antialiased selection:bg-[#012b07] selection:text-white">
      {/* Top Premium Notification Ticker */}
      <div className="w-full bg-amber-400 text-slate-950 text-[11px] py-1.5 px-4 text-center font-black shadow-xs flex items-center justify-center overflow-hidden">
        <span className="bg-amber-600 text-white text-[9px] px-1.5 py-0.5 rounded-sm mr-2 tracking-wider shrink-0">नवीनतम</span> 
        <marquee className="cursor-pointer" scrollamount="4"><Megaphone size={18} className="inline-block mr-1" /> ग्राम सभा की अति-आवश्यक बैठक दिनांक 27 जून 2026 को निर्धारित की गई है, सभी वार्ड के नागरिक समय पर अपनी उपस्थिति सुनिश्चित करें।
        </marquee>
      </div>

      {/* ग्लोबल हेडर */}
      <Header />
      
      {/* डायनामिक कंटेंट एरिया */}
      <main className="grow">
        <AppRoutes />
      </main>

      {/* ग्लोबल फुटर */}
      <Footer />
    </div>
  );
}