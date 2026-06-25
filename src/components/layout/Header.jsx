import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import logo from "../../assets/logo.jpeg";
import digitalIndiaLogo from "../../assets/digitalindia.png";
export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [activeNav, setActiveNav] = useState('🏠 होम');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('HI');

  // नेविगेशन आइटम्स का रूट मैप (URL paths के साथ)
  const navItems = [
    { name: '🏠 होम', path: '/' },
    { name: 'हमारी पंचायत', path: '/panchayat' },
    { name: 'नागरिक सेवाएं', path: '/apply' },
    { name: 'विकास कार्य', path: '/development' },
    { name: 'ऑनलाइन टेंडर', path: '/tenders' },
    { name: 'ग्राम सभा / बैठक', path: '/meetings' },
    { name: 'वित्तीय पारदर्शिता', path: '/finance' },
    { name: 'शिकायतें', path: '/complaints' },
    { name: 'डिजिटल रिकॉर्ड रूम', path: '/records' },
    { name: 'युवा एवं समुदाय', path: '/community' }
  ];

  // URL पाथ बदलने पर ऑटोमैटिक एक्टिव स्टेट सेट करने के लिए इफेक्ट
  useEffect(() => {
    const currentPath = location.pathname;
    const matchingItem = navItems.find(item => item.path === currentPath);
    if (matchingItem) {
      setActiveNav(matchingItem.name);
    }
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setActiveNav(item.name);
    setIsMobileMenuOpen(false);
    navigate(item.path); // नए पेज पर रीडायरेक्ट
  };

  return (
    <header className="w-full bg-white shadow-xs relative z-50 select-none">
      {/* Top Utility Bar */}
      <div className="bg-panchayat-dark text-white px-4 md:px-12 py-2 flex flex-wrap justify-between text-xs items-center gap-3">
        <div className="flex flex-wrap gap-5 font-medium tracking-wide text-gray-200">
          <span className="hover:text-white transition cursor-pointer">📞 01902-123456</span>
          <span className="hover:text-white transition cursor-pointer">✉️ gp.kaleramajhewti@gmail.com</span>
          <span className="hidden sm:inline">📍 कलेड़ा मझेवटी, जिला कुल्लू, हिमाचल प्रदेश - 175129</span>
        </div>
        <div className="flex items-center gap-3 ml-auto sm:ml-0">
          <button 
            onClick={() => navigate('/login')} 
            className="bg-emerald-900 hover:bg-emerald-950 border border-emerald-700 text-white font-bold px-3.5 py-1.5 rounded-md shadow-sm transition active:scale-95 cursor-pointer text-[11px]"
          >
            👤 नागरिक लॉगिन
          </button>
          <button 
            onClick={() => setLanguage(language === 'HI' ? 'EN' : 'HI')}
            className="border border-gray-300 hover:bg-gray-400 text-white-700 font-bold px-2.5 py-1.5 rounded-md transition cursor-pointer text-[11px]"
          >
            🌐 {language === 'HI' ? 'English' : 'हिंदी'}
          </button>
        </div>
      </div>
{/* Brand Identity Branding */}
<div className="px-4 md:px-12 py-5 flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-white via-slate-50/60 to-white gap-4 border-b border-gray-100">
  
  {/* Left Part: Emblem + Logo + Title */}
  <div className="flex items-center gap-4 cursor-pointer select-none" onClick={() => navigate('/')}>
    
    {/* 1. भारत का राज्य चिह्न (Ashok Stambh Emblem) */}
    <div className="w-12 h-14 flex items-center justify-center shrink-0 grayscale hover:grayscale-0 transition duration-300">
      <img 
        src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" 
        alt="State Emblem of India" 
        className="h-full object-contain"
      />
    </div>

    {/* Thin Vertical Premium Divider */}
    <div className="w-px h-10 bg-gray-250 hidden sm:block" />

    {/* 2. मुख्य पंचायत लोगो */}
    <div className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-yellow-400 rounded-xl flex items-center justify-center text-slate-950 font-black text-lg shadow-md border-2 border-white transform hover:rotate-3 transition overflow-hidden shrink-0">
      <img 
        src={logo}
        alt="Logo" 
        className="w-full h-full object-cover rounded-lg" 
      />
    </div>

    {/* 3. मुख्य शीर्षक */}
    <div>
      <h1 className="text-xl md:text-2.5xl font-black text-panchayat-dark tracking-tight leading-none flex flex-wrap items-center gap-1.5">
        ग्राम पंचायत <span className="text-amber-600 drop-shadow-3xs">कलेड़ा मझेवटी</span>
      </h1>
      <p className="text-[10px] md:text-[11px] text-gray-400 font-extrabold mt-1.5 tracking-wide uppercase">
        🏛️ डिजिटल सचिवालय - जिला कुल्लू, हिमाचल प्रदेश
      </p>
    </div>
  </div>

  {/* Right Part: Luxury Quick Utility Panel (खाली जगह को भरा गया) */}
  <div className="flex items-center gap-4 md:gap-6 ml-auto md:ml-0 flex-wrap justify-center">
    
    {/* 1. लाइव डिजिटल इंडिया एनिमेटेड बैज */}
    <div className="hidden sm:flex items-center gap-2 bg-emerald-50 border border-emerald-100 px-3 py-2 rounded-xl shadow-3xs">
      <span className="w-2 h-2 bg-emerald-600 rounded-full animate-ping" />
      <div className="text-left">
        <p className="text-[9px] font-black text-emerald-800 uppercase tracking-wider leading-none">पोर्टल स्थिति</p>
        <p className="text-[10px] font-extrabold text-slate-700 mt-0.5">२४x७ पूरी तरह सक्रिय</p>
      </div>
    </div>

    {/* 2. लाइव हेल्पडेस्क टाइमर विजेट */}
    <div className="flex items-center gap-2.5 bg-amber-50/60 border border-amber-105/40 px-3 py-2 rounded-xl shadow-3xs">
      <div className="text-xl">🕒</div>
      <div className="text-left">
        <p className="text-[9px] font-black text-amber-800 uppercase tracking-wider leading-none">कार्यालय समय</p>
        <p className="text-[10px] font-extrabold text-slate-700 mt-0.5">10:00 AM – 05:00 PM</p>
      </div>
    </div>

    {/* 3. प्रधानमंत्री राष्ट्रीय प्रतीक लोगो (छोटा बैज) */}
    <div className="w-12 h-10 bg-slate-50 border border-gray-250 rounded-xl p-1 flex items-center justify-center shadow-3xs hover:bg-white transition hidden md:flex">
  <img 
  src={digitalIndiaLogo} 
  alt="Digital India Logo" 
  className="w-full h-full object-cover"
/>
</div>

  </div>
</div>

      {/* Desktop Luxury Navigation Row */}
      <nav className="bg-panchayat-dark text-white shadow-md hidden lg:block overflow-x-auto scrollbar-none">
        <div className="flex whitespace-nowrap px-12 py-2 text-xs font-bold tracking-wide space-x-2">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item)}
              className={`px-4 py-2 rounded-md transition duration-200 cursor-pointer ${
                activeNav === item.name 
                  ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-sm scale-105 font-black' 
                  : 'hover:bg-white/10 text-gray-100 hover:text-white'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Responsive Vertical Menu Slide */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-panchayat-dark text-white border-t border-emerald-800 animate-fadeIn absolute w-full left-0 shadow-xl">
          <div className="flex flex-col p-4 space-y-1">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={`w-full text-left px-4 py-3 text-xs font-bold rounded-lg transition ${
                  activeNav === item.name 
                    ? 'bg-amber-400 text-slate-950 shadow-md font-black' 
                    : 'hover:bg-white/10 text-gray-200'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}