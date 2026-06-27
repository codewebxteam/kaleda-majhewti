import { Landmark, Phone, MapPin, Users, Mail, Map, Home, GraduationCap, Award } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function PanchayatProfile() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  // पंचायत के मुख्य आँकड़े (Quick Stats)
  const panchayatStats = [
    { icon: <Users size={18} className="text-blue-600" />, label: "कुल जनसंख्या", value: "4,520", bg: "bg-blue-50" },
    { icon: <Home size={18} className="text-emerald-600" />, label: "कुल वार्ड", value: "7", bg: "bg-emerald-50" },
    { icon: <Map size={18} className="text-amber-600" />, label: "कुल क्षेत्रफल", value: "12.5 वर्ग किमी", bg: "bg-amber-50" },
    { icon: <GraduationCap size={18} className="text-purple-600" />, label: "साक्षरता दर", value: "85%", bg: "bg-purple-50" },
  ];

  // निर्वाचित प्रतिनिधियों का लग्जरी और विस्तृत डेटा
  const representatives = [
    {
      name: "श्री रमेश कुमार", role: "प्रधान", ward: "संपूर्ण पंचायत",
      phone: "+91 98160-XXXXX", email: "pradhan@panchayat.gov",
      responsibility: "समग्र विकास एवं प्रशासनिक कार्य",
      img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=250&q=80"
    },
    {
      name: "श्रीमती सुनीता देवी", role: "उप-प्रधान", ward: "वार्ड नंबर 3",
      phone: "+91 98175-XXXXX", email: "up-pradhan@panchayat.gov",
      responsibility: "महिला सशक्तिकरण एवं शिक्षा",
      img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80"
    },
    {
      name: "श्री अनिल ठाकुर", role: "वार्ड सदस्य", ward: "वार्ड नंबर 1",
      phone: "+91 94180-XXXXX", email: "anil.w1@panchayat.gov",
      responsibility: "जल आपूर्ति एवं स्वच्छता",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80"
    },
    {
      name: "श्रीमती कांता शर्मा", role: "वार्ड सदस्य", ward: "वार्ड नंबर 2",
      phone: "+91 98052-XXXXX", email: "kanta.w2@panchayat.gov",
      responsibility: "स्वास्थ्य एवं आंगनबाड़ी",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80"
    },
  ];

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto select-none animate-fadeIn">

      {/* Back Button */}
      <div className="mb-6">
        <button
          onClick={() => navigate('/')}
          className="text-xs font-bold text-[#012b07] hover:text-[#011503] flex items-center gap-1.5 bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer transition shadow-sm border border-emerald-100"
        >
          ← मुख्य पृष्ठ पर लौटें
        </button>
      </div>

      {/* Main Luxury Container */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-150 overflow-hidden grid grid-cols-1 lg:grid-cols-4 min-h-[500px]">

        {/* Left Side Tab Switcher */}
        <div className="bg-[#012b07] p-6 border-r border-[#011503] lg:col-span-1 relative overflow-hidden">
          {/* Background Pattern effect */}
          <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-white/5 rounded-full blur-2xl"></div>

          <span className="text-[9px] font-black tracking-wider text-amber-400 uppercase bg-amber-400/10 px-2.5 py-1 rounded-sm border border-amber-400/20">जानकारी केंद्र</span>
          <h3 className="text-lg font-black mt-3 text-white tracking-tight">हमारी पंचायत</h3>
          <p className="text-[10px] text-gray-400 font-medium mt-1">कलेड़ा मझेवटी, कुल्लू</p>

          <div className="mt-8 space-y-2 relative z-10">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full text-left px-4 py-3.5 rounded-xl font-bold text-xs transition-all duration-200 cursor-pointer flex items-center gap-2 ${activeTab === 'profile' ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md scale-[1.02]' : 'bg-white/5 hover:bg-white/10 text-gray-300'
                }`}
            ><Landmark size={16} /> पंचायत परिचय व इतिहास
            </button>
            <button
              onClick={() => setActiveTab('team')}
              className={`w-full text-left px-4 py-3.5 rounded-xl font-bold text-xs transition-all duration-200 cursor-pointer flex items-center gap-2 ${activeTab === 'team' ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md scale-[1.02]' : 'bg-white/5 hover:bg-white/10 text-gray-300'
                }`}
            ><Users size={16} /> निर्वाचित प्रतिनिधि (Team)
            </button>
          </div>
        </div>

        {/* Right Content Screen */}
        <div className="lg:col-span-3 p-6 md:p-8 bg-slate-50/30">

          {/* TAB 1: PROFILE INTERFACE */}
          {activeTab === 'profile' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-black text-[#012b07] tracking-tight">ग्राम पंचायत इतिहास एवं भौगोलिक स्थिति</h2>
                <p className="text-xs text-gray-500 font-semibold mt-1">हमारी पंचायत की गौरवशाली यात्रा और वर्तमान स्वरूप</p>
              </div>

              {/* Cover Image */}
              <div className="w-full h-56 bg-slate-200 rounded-2xl overflow-hidden shadow-sm relative group">
                <img src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition duration-700" alt="Panchayat Landscape" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <span className="text-[10px] font-black bg-amber-500 text-slate-900 px-2 py-0.5 rounded-sm uppercase tracking-wider mb-1 inline-block">स्थापना: 1972</span>
                  <h3 className="text-lg font-black flex items-center gap-1.5"><MapPin size={18} className="text-amber-400" /> कलेड़ा मझेवटी, हिमाचल प्रदेश</h3>
                </div>
              </div>

              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {panchayatStats.map((stat, i) => (
                  <div key={i} className={`${stat.bg} p-3 rounded-xl border border-white/60 shadow-sm flex items-center gap-3`}>
                    <div className="bg-white p-2 rounded-lg shadow-2xs shrink-0">{stat.icon}</div>
                    <div>
                      <p className="text-[9px] font-extrabold text-gray-500 uppercase tracking-wide">{stat.label}</p>
                      <h4 className="text-sm font-black text-slate-800">{stat.value}</h4>
                    </div>
                  </div>
                ))}
              </div>

              {/* Detailed Text */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-semibold text-gray-700 leading-relaxed">
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-150 hover:border-emerald-200 transition">
                  <strong className="text-[#012b07] flex items-center gap-1.5 mb-2 text-sm border-b border-gray-100 pb-2">
                    <Map size={16} /> भौगोलिक स्थिति
                  </strong>
                  <p>ग्राम पंचायत कलेड़ा मझेवटी हिमाचल प्रदेश के जिला कुल्लू की खूबसूरत वादियों में स्थित है। यह समुद्र तल से एक आदर्श ऊंचाई पर है। यहाँ की जलवायु कृषि और बागवानी (विशेषकर सेब) के लिए बेहद अनुकूल है। प्राकृतिक जल स्रोतों और देवदार के जंगलों से घिरी यह पंचायत अपनी स्वच्छता के लिए जानी जाती है।</p>
                </div>
                <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-150 hover:border-emerald-200 transition">
                  <strong className="text-[#012b07] flex items-center gap-1.5 mb-2 text-sm border-b border-gray-100 pb-2">
                    <Award size={16} /> हमारा विजन व मिशन
                  </strong>
                  <p>तकनीक और पारदर्शिता के माध्यम से पंचायत की शासन व्यवस्था को डिजिटल बनाना। हमारा लक्ष्य है कि हर नागरिक बिना किसी परेशानी के सरकारी योजनाओं, प्रमाणपत्र सेवाओं और ग्राम सभा की जानकारी का लाभ घर बैठे उठा सके। हम एक आत्मनिर्भर और 'स्मार्ट पंचायत' बनने की दिशा में अग्रसर हैं।</p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TEAM / REPRESENTATIVES */}
          {activeTab === 'team' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="border-b border-gray-200 pb-4">
                <h2 className="text-xl font-black text-[#012b07] tracking-tight">पंचायत के निर्वाचित प्रतिनिधि</h2>
                <p className="text-xs text-gray-500 font-semibold mt-1">ग्राम पंचायत के विकास के लिए प्रतिबद्ध हमारी टीम (कार्यकाल: 2021-2026)</p>
              </div>

              {/* Luxury Grid Cards for Team */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {representatives.map((rep, idx) => (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-gray-150 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                    <div className="flex items-start gap-4">
                      <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-[3px] border-emerald-100 group-hover:border-amber-400 transition-colors duration-300 bg-gray-100 shadow-inner">
                        <img src={rep.img} alt={rep.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <span className="bg-gradient-to-r from-[#012b07] to-[#02420b] text-white text-[9px] font-extrabold px-2.5 py-0.5 rounded-sm uppercase tracking-wider shadow-sm">{rep.role}</span>
                        </div>
                        <h4 className="text-sm font-black text-gray-900 mt-1.5 group-hover:text-[#012b07] transition-colors">{rep.name}</h4>
                        <p className="text-[10px] text-amber-600 font-extrabold mt-0.5">{rep.ward}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 space-y-1.5">
                      <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1.5">
                        <span className="w-4 flex justify-center"><Award size={12} className="text-gray-400" /></span>
                        <span className="text-gray-700">{rep.responsibility}</span>
                      </p>
                      <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1.5">
                        <span className="w-4 flex justify-center"><Phone size={12} className="text-[#012b07]" /></span>
                        <span className="text-gray-700">{rep.phone}</span>
                      </p>
                      <p className="text-[10px] font-bold text-gray-500 flex items-center gap-1.5">
                        <span className="w-4 flex justify-center"><Mail size={12} className="text-[#012b07]" /></span>
                        <span className="text-gray-700">{rep.email}</span>
                      </p>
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