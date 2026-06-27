import { Monitor, Users, Trophy } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function YouthCommunity() {
  const navigate = useNavigate();

  const events = [
    { title: <><Trophy size={18} className="inline-block mr-1" /> वार्षिक ग्राम पंचायत खेलकूद प्रतियोगिता (क्रिकेट व कबड्डी)</>, status: "रजिस्ट्रेशन खुला है", target: "आयु 16-25 वर्ष", date: "15 जुलाई 2026 से" },
    { title: <><Monitor size={18} className="inline-block mr-1" /> मुख्यमंत्री मुफ्त कंप्यूटर प्रशिक्षण एवं डिजिटल साक्षरता ड्राइव</>, status: "सीटें सीमित", target: "सभी युवा", date: "01 अगस्त 2026 से" }
  ];

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-[#012b07] bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="border-b border-gray-100 pb-3 mb-6">
          <h2 className="text-xl font-black text-[#012b07] tracking-tight"><Users size={18} className="inline-block mr-1" /> युवा सशक्तिकरण एवं सामुदायिक कल्याण</h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">पंचायत के युवाओं के लिए खेल, कौशल विकास योजनाएं और सामुदायिक कार्यक्रम।</p>
        </div>

        {/* Events Grid */}
        <div className="space-y-4">
          {events.map((ev, i) => (
            <div key={i} className="p-4 border border-gray-100 rounded-xl bg-linear-to-r from-slate-50 to-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-100 text-[#011503] text-[9px] font-extrabold px-2 py-0.5 rounded-xs uppercase">{ev.status}</span>
                  <span className="text-[10px] text-gray-400 font-bold">🎯 {ev.target}</span>
                </div>
                <h4 className="text-xs font-black text-gray-900 leading-tight">{ev.title}</h4>
                <p className="text-[10px] text-gray-400 font-bold">प्रारंभ तिथि: <span className="text-gray-700">{ev.date}</span></p>
              </div>
              <button onClick={() => alert('पंजीकरण फॉर्म डाउनलोड हो रहा है...')} className="bg-[#012b07] hover:bg-[#02420b] text-white text-xs font-bold py-2 px-4 rounded-lg cursor-pointer transition shrink-0 shadow-2xs">
                🤝 भाग लें / रजिस्टर करें
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}