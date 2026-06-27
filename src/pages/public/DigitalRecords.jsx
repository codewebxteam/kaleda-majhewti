import { Home, Map } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DigitalRecords() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const records = [
    { title: "ग्राम पंचायत बीपीएल (BPL) सूची 2025-26", icon: "📋", category: "BPL", size: "1.2 MB", date: "05-01-2026" },
    { title: "भूमि वर्गीकरण एवं खसरा मानचित्र (Land Records)", icon: <Map size={18} className="inline-block" />, category: "Land", size: "4.5 MB", date: "12-02-2026" },
    { title: "मनरेगा (MGNREGA) मास्टर रोल व जॉब कार्ड सूची", icon: "📜", category: "Employment", size: "2.1 MB", date: "20-04-2026" },
    { title: "प्रधानमंत्री आवास योजना (PMAY) स्वीकृत लाभार्थी सूची", icon: <Home size={18} className="inline-block" />, category: "Housing", size: "980 KB", date: "15-05-2026" }
  ];

  const filteredRecords = records.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-[#012b07] bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4 mb-6">
          <div>
            <h2 className="text-xl font-black text-[#012b07] tracking-tight">🗄️ डिजिटल रिकॉर्ड रूम व आर्काइव</h2>
            <p className="text-xs text-gray-400 font-semibold mt-0.5">पंचायत के सभी महत्वपूर्ण दस्तावेज, सरकारी सूचियां और रिकॉर्ड्स डिजिटल रूप में उपलब्ध हैं।</p>
          </div>
          
          {/* Luxury Search Bar */}
          <input 
            type="text" 
            placeholder="दस्तावेज का नाम खोजें..." 
            className="text-xs font-semibold px-4 py-2 border border-gray-200 bg-slate-50/50 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition w-full md:w-64"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Records Listing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRecords.map((rec, i) => (
            <div key={i} className="p-4 border border-gray-100 bg-slate-50/30 rounded-xl flex items-center justify-between gap-4 hover:border-emerald-200 transition">
              <div className="space-y-1">
                <h4 className="text-xs font-black text-gray-900 leading-snug flex items-center">
                  <span className="mr-1.5 flex items-center justify-center text-[#012b07]">{rec.icon}</span> 
                  {rec.title}
                </h4>
                <p className="text-[10px] text-gray-400 font-bold">आकार: {rec.size} | अपडेटेड: {rec.date}</p>
              </div>
              <button onClick={() => alert('फ़ाइल डाउनलोड हो रही है...')} className="bg-[#012b07] hover:bg-[#011503] text-white p-2 rounded-lg text-xs cursor-pointer transition shrink-0">
                📥
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}