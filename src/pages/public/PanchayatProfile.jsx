import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PanchayatProfile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  // निर्वाचित प्रतिनिधियों का लग्जरी डेटा
  const representatives = [
    { name: "श्री रमेश कुमार", role: "प्रधान", ward: "मुख्य कार्यालय", phone: "98160-XXXXX", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80" },
    { name: "श्रीमती सुनीता देवी", role: "उप-प्रधान", ward: "वार्ड नंबर 3", phone: "98175-XXXXX", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80" },
    { name: "श्री अनिल ठाकुर", role: "वार्ड सदस्य", ward: "वार्ड नंबर 1", phone: "94180-XXXXX", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80" },
    { name: "श्रीमती कांता शर्मा", role: "वार्ड सदस्य", ward: "वार्ड नंबर 2", phone: "98052-XXXXX", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80" },
  ];

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto select-none animate-fadeIn">
      
      {/* Back Button */}
      <div className="mb-6">
        <button 
          onClick={() => navigate('/')}
          className="text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center gap-1.5 bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer transition shadow-2xs"
        >
          ← मुख्य पृष्ठ पर लौटें
        </button>
      </div>

      {/* Main Luxury Container */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-150 overflow-hidden grid grid-cols-1 lg:grid-cols-4">
        
        {/* Left Side Tab Switcher */}
        <div className="bg-panchayat-dark p-6 border-r border-emerald-900 lg:col-span-1">
          <span className="text-[9px] font-black tracking-wider text-amber-400 uppercase bg-amber-400/10 px-2 py-0.5 rounded-xs">जानकारी केंद्र</span>
          <h3 className="text-md font-black mt-2 text-white">हमारी पंचायत</h3>
          
          <div className="mt-6 space-y-1.5">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs transition duration-150 cursor-pointer ${
                activeTab === 'profile' ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md scale-[1.01]' : 'bg-white/5 hover:bg-white/10 text-gray-300'
              }`}
            >
              🏛️ पंचायत परिचय व इतिहास
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`w-full text-left px-4 py-3 rounded-xl font-bold text-xs transition duration-150 cursor-pointer ${
                activeTab === 'team' ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md scale-[1.01]' : 'bg-white/5 hover:bg-white/10 text-gray-300'
              }`}
            >
              👥 निर्वाचित प्रतिनिधि (Team)
            </button>
          </div>
        </div>

        {/* Right Content Screen */}
        <div className="lg:col-span-3 p-6 md:p-8">
          
          {/* TAB 1: PROFILE INTERFACE */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-xl font-black text-panchayat-dark tracking-tight">ग्राम पंचायत इतिहास एवं भौगोलिक स्थिति</h2>
              </div>
              
              <div className="w-full h-48 bg-slate-100 rounded-xl overflow-hidden shadow-inner relative">
                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover opacity-90" alt="Panchayat Landscape" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute bottom-3 left-4 text-white text-xs font-bold bg-black/40 px-3 py-1 rounded-full backdrop-blur-xs">📍 कलेड़ा मझेवटी, कुल्लू</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-semibold text-gray-700 leading-relaxed">
                <p className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                  <strong className="text-panchayat-dark block mb-1 text-sm">🏔️ भौगोलिक स्थिति:</strong>
                  ग्राम पंचायत कलेड़ा मझेवटी हिमाचल प्रदेश के जिला कुल्लू की खूबसूरत वादियों में स्थित है। यह समुद्र तल से एक आदर्श ऊंचाई पर है और प्राकृतिक संसाधनों से समृद्ध है।
                </p>
                <p className="bg-slate-50 p-4 rounded-xl border border-gray-100">
                  <strong className="text-panchayat-dark block mb-1 text-sm">🎯 हमारा विजन:</strong>
                  तकनीक और पारदर्शिता के माध्यम से पंचायत की शासन व्यवस्था को डिजिटल बनाना, ताकि हर नागरिक बिना किसी परेशानी के सरकारी योजनाओं और प्रमाणपत्र सेवाओं का लाभ घर बैठे उठा सके।
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: TEAM / REPRESENTATIVES */}
          {activeTab === 'team' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-100 pb-3">
                <h2 className="text-xl font-black text-panchayat-dark tracking-tight">पंचायत के निर्वाचित प्रतिनिधि</h2>
              </div>

              {/* Luxury Grid Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {representatives.map((rep, idx) => (
                  <div key={idx} className="bg-slate-50/50 p-4 rounded-2xl border border-gray-100 flex items-center gap-4 hover:shadow-md transition duration-200">
                    <div className="w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-emerald-800 bg-gray-200">
                      <img src={rep.img} alt={rep.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="bg-emerald-100 text-emerald-900 text-[9px] font-extrabold px-2 py-0.5 rounded-sm uppercase tracking-wider">{rep.role}</span>
                      <h4 className="text-xs font-black text-gray-900 mt-1">{rep.name}</h4>
                      <p className="text-[10px] text-gray-400 font-bold mt-0.5">{rep.ward}</p>
                      <p className="text-[10px] text-emerald-800 font-bold mt-1">📞 {rep.phone}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
}