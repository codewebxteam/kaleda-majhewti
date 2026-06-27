import { CheckCircle } from 'lucide-react';
import React, { useState } from 'react';

export default function RecordRoomAdmin() {
  const [recordData, setRecordData] = useState({ title: '', category: 'BPL' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Record Uploaded:", recordData);
    alert(<><CheckCircle size={18} className="inline-block mr-1" /> नया रिकॉर्ड पब्लिक आर्काइव में अपलोड कर दिया गया है।</>);
  };

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      <h2 className="text-xl font-black text-[#012b07] tracking-tight mb-4">🗄️ डिजिटल रिकॉर्ड रूम अपलोड</h2>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-2xl shadow-xl border border-gray-150 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">दस्तावेज का नाम *</label>
            <input type="text" required placeholder="जैसे: BPL सूची 2026-27" className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" onChange={(e) => setRecordData({...recordData, title: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">दस्तावेज की श्रेणी *</label>
            <select className="w-full text-xs font-bold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] cursor-pointer" onChange={(e) => setRecordData({...recordData, category: e.target.value})}>
              <option value="BPL">बीपीएल / अंत्योदय सूची</option>
              <option value="Land">भूमि / खसरा रिकॉर्ड</option>
              <option value="Meeting">ग्राम सभा प्रस्ताव (Resolution)</option>
              <option value="Scheme">सरकारी योजना दिशानिर्देश</option>
            </select>
          </div>
        </div>

        {/* File Upload Zone */}
        <div className="border-2 border-dashed border-emerald-300 bg-emerald-50/30 rounded-xl p-8 text-center cursor-pointer hover:bg-emerald-50 transition">
          <div className="text-3xl mb-2">📁</div>
          <h4 className="text-xs font-black text-[#011503]">क्लिक करें या पीडीएफ यहाँ खींचें</h4>
          <p className="text-[10px] font-bold text-gray-500 mt-1">Maximum file size: 5MB (PDF only)</p>
          <input type="file" accept=".pdf" required className="hidden" id="fileUpload" />
          <label htmlFor="fileUpload" className="mt-4 inline-block bg-[#012b07] text-white text-[10px] font-black px-4 py-2 rounded-lg cursor-pointer">
            फाइल चुनें
          </label>
        </div>

        <button type="submit" className="w-full bg-slate-900 hover:bg-black text-white font-black text-xs py-3 rounded-lg shadow-md transition uppercase tracking-wider">
          ☁️ रिकॉर्ड पब्लिक पोर्टल पर लाइव करें
        </button>
      </form>
    </div>
  );
}