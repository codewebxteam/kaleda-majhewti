import { Home, FileText, CheckCircle, Users, IndianRupee, Map } from 'lucide-react';
import React from 'react';

export default function Stats() {
  const statsData = [
    { label: "कुल जनसंख्या", val: "2,856", sub: "पंजीकृत नागरिक", icon: <Users size={18} />, color: "text-blue-600 bg-blue-50/80" },
    { label: "कुल परिवार", val: "598", sub: "घर / परिवार", icon: <Home size={18} />, color: "text-[#02420b] bg-emerald-50/80" },
    { label: "कुल क्षेत्रफल", val: "12.45", sub: "वर्ग कि.मी. दायरा", icon: <Map size={18} />, color: "text-purple-600 bg-purple-50/80" },
    { label: "कुल आवेदन", val: "1,245", sub: "इस महीने प्राप्त", icon: <FileText size={18} />, color: "text-orange-600 bg-orange-50/80" },
    { label: "पूर्ण विकास कार्य", val: "32", sub: "सफलतापूर्वक पूर्ण", icon: <CheckCircle size={18} />, color: "text-teal-600 bg-teal-50/80" },
    { label: "कुल बजट (2025-26)", val: <><IndianRupee size={18} className="inline-block mr-1" /> 1,25,48,000</>, sub: "राजस्व बजट आवंटन", icon: <IndianRupee size={18} />, color: "text-amber-600 bg-amber-50/80" },
  ];

  return (
    <section className="px-4 md:px-12 py-4 -mt-8 relative z-30 select-none">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {statsData.map((stat, i) => (
          <div 
            key={i} 
            onClick={() => alert(`डिटेल सांख्यिकी: ${stat.label} (${stat.val})`)}
            className="bg-white p-4 rounded-xl shadow-md border border-gray-100/70 flex items-center space-x-3 hover:shadow-lg hover:-translate-y-0.5 transition duration-200 cursor-pointer"
          >
            <div className={`p-2.5 rounded-xl text-lg ${stat.color} shrink-0 shadow-2xs`}>
              {stat.icon}
            </div>
            <div>
              <p className="text-[10px] text-gray-400 font-extrabold tracking-wide uppercase">{stat.label}</p>
              <h4 className="text-base font-black text-slate-900 mt-0.5 tracking-tight">{stat.val}</h4>
              <p className="text-[9px] text-gray-400 font-bold">{stat.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}