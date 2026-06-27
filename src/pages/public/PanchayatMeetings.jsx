import { MapPin, Calendar } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PanchayatMeetings() {
  const navigate = useNavigate();

  const activeMeetings = [
    { date: "27", month: "जून", year: "2026", title: "ग्राम सभा की त्रैमासिक आम बैठक", time: "12:00 PM", loc: "मुख्य पंचायत घर प्रांगण", agenda: "नयी सड़कों का आवंटन एवं वार्षिक बजट 2026 समीक्षा" },
    { date: "18", month: "जुलाई", year: "2026", title: "जल संरक्षण एवं वर्षा जल संचयन विशेष बैठक", time: "11:00 AM", loc: "सामुदायिक हॉल वार्ड 2", agenda: "अमृत सरोवर योजना का क्रियान्वयन" }
  ];

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-[#012b07] bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="border-b border-gray-100 pb-3 mb-6">
          <h2 className="text-xl font-black text-[#012b07] tracking-tight"><Calendar size={18} className="inline-block mr-1" /> ग्राम सभा बैठकें एवं निर्णय कार्यवृत्त</h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">लोकतांत्रिक चर्चाओं का मुख्य केंद्र। बैठकों की तिथि, समय एवं एजेंडा विवरण।</p>
        </div>

        {/* Expanded Meetings Schedule Block */}
        <div className="space-y-4">
          {activeMeetings.map((meet, i) => (
            <div key={i} className="p-5 border border-gray-100 bg-slate-50/40 rounded-2xl flex flex-col md:flex-row gap-5 items-start">
              {/* Premium Date Calendar Icon Block */}
              <div className="bg-[#012b07] text-white text-center rounded-xl p-3 min-w-[70px] shadow-md shrink-0 flex flex-col justify-center">
                <p className="text-lg font-black leading-none">{meet.date}</p>
                <p className="text-[10px] font-black mt-1 text-amber-300 uppercase tracking-wider">{meet.month}</p>
                <p className="text-[8px] opacity-60 mt-0.5">{meet.year}</p>
              </div>

              {/* Text Description */}
              <div className="space-y-1.5 grow">
                <h4 className="text-sm font-black text-gray-900 leading-snug">{meet.title}</h4>
                <div className="flex flex-wrap text-[11px] font-bold text-gray-400 gap-x-4 gap-y-1">
                  <span>🕐 समय: <span className="text-gray-700">{meet.time}</span></span>
                  <span><MapPin size={18} className="inline-block mr-1" /> स्थान: <span className="text-gray-700">{meet.loc}</span></span>
                </div>
                <div className="bg-white p-2.5 rounded-lg border border-gray-150/60 mt-2">
                  <p className="text-xs font-semibold text-gray-700"><span className="text-amber-600 font-black">📋 मुख्य एजेंडा:</span> {meet.agenda}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}