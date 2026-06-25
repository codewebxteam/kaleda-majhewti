import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function DevelopmentWorks() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const works = [
    { id: "DW-102", title: "मुख्य मार्ग इंटरलॉकिंग सीमेंट रास्ता निर्माण", budget: "₹ 12,50,000", status: "प्रगति पर", progress: 65, ward: "वार्ड नं. 2", date: "15-03-2026" },
    { id: "DW-103", title: "सामुदायिक भवन मरम्मत एवं सुदृढ़ीकरण", budget: "₹ 8,20,000", status: "पूर्ण", progress: 100, ward: "वार्ड नं. 4", date: "10-01-2026" },
    { id: "DW-104", title: "वार्ड 1 और 3 में सोलर स्ट्रीट लाइट स्थापना", budget: "₹ 4,50,000", status: "प्रगति पर", progress: 40, ward: "मिश्रित वार्ड", date: "02-04-2026" },
    { id: "DW-105", title: "प्राथमिक स्वास्थ्य केंद्र चारदीवारी निर्माण", budget: "₹ 6,00,000", status: "स्वीकृत", progress: 0, ward: "वार्ड नं. 5", date: "Pending" }
  ];

  const filteredWorks = filter === 'all' ? works : works.filter(w => w.status === filter);

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-emerald-800 bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4 mb-6">
          <div>
            <h2 className="text-xl font-black text-panchayat-dark tracking-tight">🏗️ विकास कार्य एवं परियोजनाएं</h2>
            <p className="text-xs text-gray-400 font-semibold mt-0.5">पंचायत के अंतर्गत चल रहे विकास कार्यों की लाइव स्थिति।</p>
          </div>
          
          {/* Luxury Status Filter Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold space-x-1">
            {['all', 'प्रगति पर', 'पूर्ण', 'स्वीकृत'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-3 py-1.5 rounded-lg cursor-pointer transition ${filter === status ? 'bg-panchayat-dark text-white shadow-xs' : 'text-gray-500 hover:text-gray-900'}`}
              >
                {status === 'all' ? '📄 सभी कार्य' : status}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredWorks.map((work) => (
            <div key={work.id} className="border border-gray-100 bg-slate-50/40 p-4 rounded-xl flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] bg-slate-200 text-slate-800 px-2 py-0.5 rounded-md font-bold">{work.id}</span>
                  <span className={`text-[10px] font-black px-2 py-0.5 rounded-md ${work.status === 'पूर्ण' ? 'bg-emerald-100 text-emerald-900' : work.status === 'प्रगति पर' ? 'bg-amber-100 text-amber-900 animate-pulse' : 'bg-blue-100 text-blue-900'}`}>{work.status}</span>
                </div>
                <h4 className="text-xs font-black text-gray-900 mt-2.5 leading-tight">{work.title}</h4>
                <p className="text-[10px] text-gray-400 font-bold mt-1">📍 {work.ward} | प्रारंभ: {work.date}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-gray-100/70">
                <div className="flex justify-between text-xs font-bold mb-1">
                  <span className="text-gray-500">बजट: <span className="text-gray-900">{work.budget}</span></span>
                  <span className="text-panchayat-dark">{work.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-emerald-700 h-full transition-all duration-500" style={{ width: `${work.progress}%` }} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}