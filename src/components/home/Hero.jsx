import { FileText, Wrench, Megaphone, Phone } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import dp from "../../assets/Hero.jpeg";
import bgImage from "../../assets/bg.jpg";

export default function Hero() {
  const navigate = useNavigate();
  const bg = `url(${bgImage})`;

  const actionCards = [
    { title: "नागरिक सेवाएं", desc: "ऑनलाइन आवेदन फॉर्म", icon: <FileText size={18} />, path: "/apply" },
    { title: "विकास कार्य देखें", desc: "योजनाओं की लाइव ट्रैकिंग", icon: <Wrench size={18} />, path: "/development" },
    { title: "सूचना बोर्ड देखें", desc: "ताजा नोटिस एवं घोषणाएं", icon: <Megaphone size={18} />, path: "/meetings" },
    { title: "शिकायत दर्ज करें", desc: "अपनी समस्या सीधे भेजें", icon: "💬", path: "/complaints" }
  ];

  return (
    <section className="relative w-full min-h-[520px] lg:min-h-[600px] bg-slate-950 flex items-center text-white px-4 sm:px-6 md:px-12 py-12 lg:py-16 overflow-hidden select-none">
      
      {/* 1. बैकग्राउंड इमेज - अब ये सबसे पीछे है, बिना ब्लेंडिंग और पूरी ओपेसिटी (100%) के साथ */}
      <div 
        className="absolute inset-0 bg-contain bg-center bg-no-repeat lg:bg-cover scale-100 transition-transform duration-1000 z-0" 
        style={{ backgroundImage: bg }} 
      />

      {/* 2. लग्जरी डार्क ग्रेडिएंट ओवरले - इसे z-10 पर रखा है ताकि ये इमेज के ऊपर एक हल्का सा शेड बनाए जिससे टेक्स्ट बिल्कुल साफ पढ़ा जा सके, लेकिन इमेज भी पूरी दिखे */}
      <div className="absolute inset-0 bg-gradient-to-r from-panchayat-dark/90 via-panchayat-dark/40 to-transparent z-10" />

      {/* Main Content Container - z-20 (यह हमेशा ऊपर रहेगा) */}
      <div className="relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 w-full items-center max-w-7xl mx-auto">
        
        {/* Left Welcome Area */}
        <div className="lg:col-span-7 space-y-6 lg:space-y-8 text-center lg:text-left">
          <div className="space-y-4">
            <span className="text-xs font-black text-amber-450 tracking-widest uppercase bg-amber-400/10 border border-amber-450/20 px-4 py-1.5 rounded-full inline-block">
              डिजिटल इंडिया मिशन ✨
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5.5xl font-black tracking-tight leading-none text-white">
              ग्राम पंचायत <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-300 drop-shadow-xs">कलेड़ा मझेवटी</span> में आपका स्वागत है
            </h2>
            <p className="text-sm md:text-base text-gray-300 font-medium max-w-2xl leading-relaxed mx-auto lg:mx-0">
              हमारा लक्ष्य आधुनिक digital तकनीक के माध्यम से पंचायत के सभी नागरिक कार्यों और सार्वजनिक सेवाओं को अत्यंत सरल, पारदर्शी, तीव्र और सुरक्षित बनाना है।
            </p>
          </div>
          
          {/* Action Cards Panel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 max-w-xl sm:max-w-none mx-auto">
            {actionCards.map((badge, index) => (
              <div 
                key={index}
                onClick={() => {
                  navigate(badge.path);
                  window.scrollTo(0, 0);
                }}
                className="bg-white text-gray-900 p-4 rounded-xl shadow-lg border border-gray-150 hover:border-amber-400 hover:-translate-y-1 active:translate-y-0 active:scale-98 transition-all duration-200 cursor-pointer flex items-center gap-4 group"
              >
                <div className="text-2xl bg-slate-50 p-2.5 rounded-xl group-hover:bg-amber-50 group-hover:scale-105 transition duration-300 shrink-0 shadow-3xs">
                  {badge.icon}
                </div>
                <div className="text-left">
                  <h4 className="font-black text-xs md:text-sm text-[#012b07] group-hover:text-amber-600 transition tracking-tight">
                    {badge.title}
                  </h4>
                  <p className="text-[10px] md:text-[11px] text-gray-400 font-bold mt-0.5">
                    {badge.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Pradhan Portrait Luxury Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end w-full mt-8 lg:mt-0">
          <div className="bg-white text-gray-900 p-6 sm:p-8 rounded-3xl shadow-2xl border border-gray-150 flex flex-col items-center text-center relative w-full max-w-md transition-all duration-300 hover:shadow-[#011503]/20 hover:border-emerald-100">
            
            {/* Profile Image Container */}
            <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full border-[6px] border-[#012b07] overflow-hidden bg-slate-50 shadow-xl mb-5 transform hover:scale-102 transition duration-300">
              <img 
                src={dp}
                alt="प्रधान पोर्ट्रेट" 
                className="w-full h-full object-cover object-top" 
              />
            </div>

            {/* Header Badge */}
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-[#012b07] bg-emerald-50 border border-emerald-100/70 px-4 py-1.5 rounded-full shadow-2xs mb-1">
              प्रधान संदेश
            </span>

            {/* Quote Section */}
            <div className="relative w-full px-2">
              <span className="absolute -top-3 left-0 text-4xl text-emerald-200/50 font-serif font-black">“</span>
              <p className="text-xs sm:text-sm md:text-base italic text-gray-700 my-4 leading-relaxed font-semibold relative z-10 px-4">
                हमारी ग्राम पंचायत एवं हर नागरिक का सर्वांगीण विकास एवं हर नागरिक को घर बैठे डिजिटल सुविधाएं उपलब्ध कराना ही हमारा संकल्प है।
              </p>
              <span className="absolute -bottom-5 right-0 text-4xl text-emerald-200/50 font-serif font-black">”</span>
            </div>

            <div className="w-16 h-0.5 bg-amber-500 rounded-full my-3 shadow-2xs" />

            <h4 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
              अशवनी शर्मा
            </h4>
            <div className="flex flex-col items-center mt-0.5 space-y-1 text-center">
              <p className="text-[10px] sm:text-xs font-bold text-gray-500 tracking-wide">
                प्रधान / सरपंच
              </p>
              <p className="text-[10px] sm:text-[11px] font-bold text-gray-500 tracking-wide flex items-center gap-1">
                <Phone size={12} className="text-[#012b07]" /> 7807472516
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}