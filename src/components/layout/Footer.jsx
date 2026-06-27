import { Home, Landmark, Phone, Globe, ShieldCheck, Monitor, Users } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import logo from "../../assets/logo.png";

export default function Footer() {
  const navigate = useNavigate();

  // फुटर के क्विक लिंक्स
  const quickLinks = [
    { name: <><Home size={18} className="inline-block mr-1" /> मुख्य पृष्ठ</>, path: "/" },
    { name: <><Landmark size={18} className="inline-block mr-1" /> हमारी पंचायत</>, path: "/panchayat" },
    { name: "✨ नागरिक सेवाएं", path: "/apply" },
    { name: "🚧 विकास कार्य स्थिति", path: "/development" },
    { name: "📑 ऑनलाइन टेंडर", path: "/tenders" }
  ];

  const policyLinks = [
    { name: "🔒 गोपनीयता नीति (Privacy Policy)", path: "/" },
    { name: "📋 नियम एवं शर्तें (Terms)", path: "/" },
    { name: <><Globe size={18} className="inline-block mr-1" /> हाइपरलिंक नीति</>, path: "/" },
    { name: "सद्भावना संदेश", path: "/" }
  ];

  return (
    <footer className="w-full bg-[#012b07] text-white font-sans mt-auto select-none border-t-4 border-amber-500">
      
      {/* 1. Top Section: जन भागीदारी एवं पारदर्शिता पिलर्स (As seen in image) */}
      <div className="px-4 md:px-12 py-6 bg-black/15 grid grid-cols-2 md:grid-cols-4 gap-6 text-center border-b border-white/5">
        {[
          { label: "पारदर्शिता", desc: "हर कार्य व बजट जनता के लिए लाइव", icon: <ShieldCheck size={18} /> },
          { label: "जन भागीदारी", desc: "आपका बहुमूल्य मत, हमारा सच्चा प्रयास", icon: <Users size={18} /> },
          { label: "डिजिटल पंचायत", desc: "सशक्त, तीव्र और सुलभ ऑनलाइन समाधान", icon: <Monitor size={18} /> },
          { label: "स्वच्छ व समृद्ध गांव", desc: "सतत और समग्र विकास ही हमारा लक्ष्य", icon: "🌿" }
        ].map((pillar, idx) => (
          <div key={idx} className="p-2 border-r border-white/5 last:border-none flex flex-col items-center justify-center">
            <span className="text-xl mb-1">{pillar.icon}</span>
            <h5 className="text-xs font-black text-amber-400 tracking-wide">{pillar.label}</h5>
            <p className="text-[10px] text-gray-300 font-medium mt-0.5">{pillar.desc}</p>
          </div>
        ))}
      </div>

      {/* 2. Middle Section: Links & Contact Details */}
      <div className="px-4 md:px-12 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Column A: ब्रांड और संक्षिप्त परिचय */}
        <div className="space-y-3 text-center md:text-left">
          <div className="flex items-center gap-3 justify-center md:justify-start">
            <div className="w-10 h-10 bg-white text-[#012b07] rounded-lg flex items-center justify-center font-black text-sm shadow-md">
              <img 
                src={logo}
                alt="Logo" 
                className="w-full h-full object-cover rounded-lg" 
              />
            </div>
            <h3 className="text-sm font-black tracking-wide text-amber-400">ग्राम पंचायत कलेड़ा मझेवटी</h3>
          </div>
          <p className="text-[11px] text-gray-300 font-medium leading-relaxed max-w-sm">
            हिमाचल प्रदेश के जिला शिमला की एक आदर्श डिजिटल पंचायत, जो अत्याधुनिक तकनीक के माध्यम से अपने नागरिकों को पारदर्शी और सुलभ शासन प्रणाली प्रदान करने के लिए प्रतिबद्ध है।
          </p>
        </div>

        {/* Column B: महत्वपूर्ण लिंक्स (Interactive Quick Links) */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs font-black text-amber-400 border-b border-white/10 pb-1.5 mb-3 uppercase tracking-wider">मुख्य नेविगेशन</h4>
            <ul className="space-y-2 text-[11px] font-bold text-gray-300">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <button onClick={() => { navigate(link.path); window.scrollTo(0, 0); }} className="hover:text-amber-400 transition cursor-pointer text-left">
                    • {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-black text-amber-400 border-b border-white/10 pb-1.5 mb-3 uppercase tracking-wider">सरकारी नीतियां</h4>
            <ul className="space-y-2 text-[11px] font-bold text-gray-300">
              {policyLinks.map((link, i) => (
                <li key={i}>
                  <button onClick={() => navigate(link.path)} className="hover:text-amber-400 transition cursor-pointer text-left">
                    • {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column C: संपर्क सूत्र एवं सोशल मीडिया */}
        <div className="space-y-4 text-center md:text-left">
          <div>
            <h4 className="text-xs font-black text-amber-400 border-b border-white/10 pb-1.5 mb-2 uppercase tracking-wider">हेल्पलाइन केंद्र</h4>
            <p className="text-[11px] font-bold text-gray-200">📧 gp.kaleramajhewti@gmail.com</p>
            <p className="text-[11px] font-bold text-gray-200 mt-1"><Phone size={18} className="inline-block mr-1" /> +91 78074 72516 (कार्यालय समय: 10AM - 5PM)</p>
          </div>
          
          {/* Luxury Social Icons */}
          <div className="flex justify-center md:justify-start gap-2.5 pt-1">
            <button className="w-7 h-7 rounded-full bg-white/5 hover:bg-blue-600 transition flex items-center justify-center text-xs cursor-pointer shadow-2xs">🔵</button>
            <button className="w-7 h-7 rounded-full bg-white/5 hover:bg-green-600 transition flex items-center justify-center text-xs cursor-pointer shadow-2xs">🟢</button>
            <button className="w-7 h-7 rounded-full bg-white/5 hover:bg-sky-500 transition flex items-center justify-center text-xs cursor-pointer shadow-2xs"><Globe size={18} /></button>
            <button className="w-7 h-7 rounded-full bg-white/5 hover:bg-red-600 transition flex items-center justify-center text-xs cursor-pointer shadow-2xs">🔴</button>
          </div>
        </div>

      </div>

      {/* 3. Bottom Strip: कॉपीराइट, डेवलपर विवरण और एडमिन लॉगिन */}
      <div className="px-4 md:px-12 py-4 bg-black/25 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-400 gap-4 border-t border-white/5">
        
        <p className="text-center md:text-left">
          © 2026 ग्राम पंचायत कलेड़ा मझेवटी। सभी अधिकार सुरक्षित एवं डिजिटल रक्षित हैं।
        </p>
        
        <div className="flex items-center gap-4 font-semibold text-gray-300 flex-wrap justify-center">
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-[#02420b] rounded-full animate-ping"></span>
            <p>Designed for <span className="text-amber-400 font-bold">Digital Panchayat India</span></p>
          </div>

          {/* Admin Divider */}
          <div className="h-4 w-px bg-white/20 hidden sm:block"></div>
          
          {/* Luxury Admin Access Button */}
          <button 
            onClick={() => { navigate('/admin-login'); window.scrollTo(0,0); }}
            className="flex items-center gap-1.5 text-gray-400 hover:text-amber-400 transition cursor-pointer group"
          >
            <span className="text-xs group-hover:scale-110 transition">🔒</span> 
            <span className="uppercase tracking-widest font-black text-[9px]">Admin Portal</span>
          </button>
        </div>

      </div>

    </footer>
  );
}