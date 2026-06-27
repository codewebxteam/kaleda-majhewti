import { MapPin, Wrench, CheckCircle, IndianRupee } from 'lucide-react';
import React, { useState } from 'react';

export default function DevelopmentAdmin() {
  const [projectData, setProjectData] = useState({ title: '', budget: '', scheme: '15वां वित्त आयोग', gps: '31.9578° N, 77.1095° E' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("New Project Added:", projectData);
    alert(<><CheckCircle size={18} className="inline-block mr-1" /> नया विकास कार्य सफलतापूर्वक जोड़ दिया गया है।</>);
  };

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      <h2 className="text-xl font-black text-[#012b07] tracking-tight mb-4"><Wrench size={18} className="inline-block mr-1" /> नया विकास कार्य जोड़ें</h2>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-150 space-y-6">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">योजना / कार्य का नाम *</label>
            <input type="text" required placeholder="जैसे: वार्ड 2 में सीसी रोड निर्माण" className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" onChange={(e) => setProjectData({...projectData, title: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">स्वीकृत बजट (₹) *</label>
            <input type="number" required placeholder="बजट राशि" className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" onChange={(e) => setProjectData({...projectData, budget: e.target.value})} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">सरकारी मद / फण्ड का नाम</label>
            <select className="w-full text-xs font-bold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" onChange={(e) => setProjectData({...projectData, scheme: e.target.value})}>
              <option>15वां वित्त आयोग</option>
              <option>मनरेगा (MGNREGA)</option>
              <option>विधायक निधि</option>
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">GPS लोकेशन (Coordinates)</label>
            <input type="text" value={projectData.gps} className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-100 border border-gray-200 rounded-lg text-[#012b07]" readOnly />
            <p className="text-[9px] text-gray-400 font-bold mt-1"><MapPin size={18} className="inline-block mr-1" /> ऑटो-डिटेक्टेड लोकेशन</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50">
            <p className="text-xl mb-1">📸</p>
            <p className="text-[10px] font-black text-gray-600">कार्य से पूर्व (Before) की तस्वीर</p>
            <input type="file" className="hidden" />
          </div>
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center cursor-pointer hover:bg-slate-50">
            <p className="text-xl mb-1">🚧</p>
            <p className="text-[10px] font-black text-gray-600">प्रगति (In-Progress) की तस्वीर</p>
            <input type="file" className="hidden" />
          </div>
        </div>

        <button type="submit" className="w-full bg-[#012b07] hover:bg-[#011503] text-white font-black text-xs py-3 rounded-lg shadow-md transition uppercase tracking-wider">
          ✓ प्रोजेक्ट डेटाबेस में सुरक्षित करें
        </button>
      </form>
    </div>
  );
}