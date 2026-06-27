import { FileText, MapPin, Calendar } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function QuickLinks() {
  const navigate = useNavigate();

  const services = [
    "चरित्र प्रमाण पत्र", "हिमाचली प्रमाण पत्र", "आय प्रमाण पत्र",
    "जाति प्रमाण पत्र", "परिवार रजिस्टर नकल", "जन्म प्रमाण पत्र",
    "मृत्यु प्रमाण पत्र", "बेरोजगार प्रमाण पत्र", "अन्य प्रमाण पत्र"
  ];

  const meetings = [
    { date: "27", month: "जुलाई", title: "ग्राम सभा की आम बैठक", time: "12:00 PM", loc: "मुख्य पंचायत भवन" },
    { date: "18", month: "जुलाई", title: "विकास कार्यों की समीक्षा बैठक", time: "11:00 AM", loc: "वार्ड कार्यालय" }
  ];

  const handleServiceClick = (serviceName) => {
    // क्लिक करने पर बिना किसी अलर्ट के सीधे स्टेट पास करते हुए फ्रेश फॉर्म पेज पर रीडायरेक्ट
    navigate('/apply', { state: { defaultService: serviceName } });
  };

  return (
    <section className="px-4 md:px-12 py-8 grid grid-cols-1 lg:grid-cols-3 gap-6 select-none">
      
      {/* Block 1: नागरिक सेवाएं */}
      <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100/80">
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-xs font-black text-[#012b07] tracking-wider uppercase flex items-center gap-2">
            ✨ डिजिटल नागरिक काउंटर
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {services.map((ser) => (
            <div 
              key={ser} 
              onClick={() => handleServiceClick(ser)}
              className="p-3 border border-gray-100 rounded-xl flex items-center gap-3 hover:bg-emerald-50/40 hover:border-emerald-200 text-gray-700 font-bold transition cursor-pointer shadow-2xs hover:-translate-y-0.5 duration-200"
            >
              <span className="text-[#012b07] text-xs"><FileText size={18} /></span>
              <span className="text-xs tracking-tight">{ser}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Block 2: लाइव विकास कार्य स्थिति */}
      <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100/80">
        <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-xs font-black text-[#012b07] tracking-wider uppercase">🚧 विकास कार्य स्थिति</h3>
          <span className="bg-emerald-100 text-[#011503] text-[9px] font-extrabold px-2 py-0.5 rounded-sm">लाइव</span>
        </div>
        <div className="space-y-4">
          <div className="w-full h-36 bg-gray-100 rounded-xl overflow-hidden shadow-inner">
            <img src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="Road Progress" />
          </div>
          <div>
            <h4 className="font-extrabold text-xs text-gray-900">गांव में मुख्य सीमेंट मार्ग निर्माण</h4>
            <p className="text-[10px] text-gray-400 font-bold mt-0.5"><MapPin size={18} className="inline-block mr-1" /> स्थान: वार्ड नं. 2, कलेड़ा मझेवटी</p>
            <div className="w-full bg-slate-100 h-1.5 rounded-full mt-3 overflow-hidden">
              <div className="bg-[#012b07] h-full w-[65%] rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Block 3: ग्राम सभा बैठकें */}
      <div className="bg-white p-5 rounded-2xl shadow-xs border border-gray-100/80">
        <div className="mb-4 border-b border-slate-100 pb-3">
          <h3 className="text-xs font-black text-[#012b07] tracking-wider uppercase"><Calendar size={18} className="inline-block mr-1" /> आगामी बैठकें</h3>
        </div>
        <div className="space-y-2.5">
          {meetings.map((meet, i) => (
            <div key={i} className="flex items-center space-x-3.5 p-2 rounded-xl border border-gray-100/60 bg-slate-50/30">
              <div className="bg-[#012b07] text-white text-center rounded-lg py-1.5 px-2 min-w-[50px] shadow-xs shrink-0">
                <p className="text-xs font-black leading-none">{meet.date}</p>
                <p className="text-[8px] font-bold mt-1 text-amber-300 uppercase">{meet.month}</p>
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-gray-900 line-clamp-1">{meet.title}</h4>
                <p className="text-[10px] text-gray-400 font-medium mt-0.5">🕐 {meet.time} | 📍 {meet.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}