import { CheckCircle, Megaphone, IndianRupee } from 'lucide-react';
import React from 'react';

export default function TenderAdmin() {
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Tender Published!");
    alert(<><CheckCircle size={18} className="inline-block mr-1" /> नया ई-टेंडर पोर्टल पर लाइव कर दिया गया है।</>);
  };

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      <h2 className="text-xl font-black text-[#012b07] tracking-tight mb-4">📑 नया ई-टेंडर (NIT) जारी करें</h2>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-xl border border-gray-150 space-y-4">
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-gray-600">टेंडर का शीर्षक (Tender Subject) *</label>
          <input type="text" required placeholder="कार्य का विवरण..." className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">अनुमानित लागत (Estimated Value) *</label>
            <input type="number" required placeholder=<><IndianRupee size={18} className="inline-block mr-1" /> में</> className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" />
          </div>
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">अंतिम तिथि (Last Date) *</label>
            <input type="date" required className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" />
          </div>
        </div>

        <div className="border border-amber-200 bg-amber-50 p-4 rounded-xl flex items-center justify-between mt-4">
          <div>
            <h4 className="text-xs font-black text-amber-900">BOQ (Bill of Quantities) प्रपत्र</h4>
            <p className="text-[10px] text-amber-700 font-bold mt-0.5">ठेकेदारों के लिए पीडीएफ अपलोड करें</p>
          </div>
          <input type="file" required className="text-[10px] font-bold cursor-pointer file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-bold file:bg-amber-200 file:text-amber-900 hover:file:bg-amber-300" />
        </div>

        <button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-black text-xs py-3 rounded-lg shadow-md transition uppercase tracking-wider mt-4 cursor-pointer"><Megaphone size={18} className="inline-block mr-1" /> टेंडर पब्लिश करें
        </button>
      </form>
    </div>
  );
}