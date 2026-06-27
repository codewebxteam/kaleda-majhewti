import { IndianRupee } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function FinanceTransparency() {
  const navigate = useNavigate();

  const logs = [
    { date: "22-06-2026", head: "15वां वित्त आयोग अनुदान", amount: "+ ₹ 24,50,000", type: "credit", desc: "केंद्रीय विकास ग्रांट रिलीज" },
    { date: "18-06-2026", head: "सामुदायिक भवन सामग्री भुगतान", amount: "- ₹ 3,12,000", type: "debit", desc: "मेसर्स ठाकुर सप्लायर्स" },
    { date: "05-06-2026", head: "स्वच्छता ग्रांट निधि व्यय", amount: "- ₹ 85,000", type: "debit", desc: "कचरा प्रबंधन किट क्रय" }
  ];

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-[#012b07] bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="border-b border-gray-100 pb-3 mb-6">
          <h2 className="text-xl font-black text-[#012b07] tracking-tight"><IndianRupee size={18} className="inline-block mr-1" /> वित्तीय पारदर्शिता एवं ऑडिट लेखा</h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">पंचायत के बैंक खातों और सरकारी अनुदान व्यय का लाइव पारदर्शी लेखा-जोखा।</p>
        </div>

        {/* Summary Metric Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl">
            <p className="text-[10px] text-[#012b07] font-extrabold uppercase">कुल प्राप्त अनुदान (2025-26)</p>
            <h3 className="text-lg font-black text-[#011503] mt-1"><IndianRupee size={18} className="inline-block mr-1" /> 1,25,48,000</h3>
          </div>
          <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
            <p className="text-[10px] text-red-800 font-extrabold uppercase">कुल स्वीकृत व्यय (अब तक)</p>
            <h3 className="text-lg font-black text-red-950 mt-1"><IndianRupee size={18} className="inline-block mr-1" /> 42,18,500</h3>
          </div>
          <div className="bg-amber-50 border border-amber-100 p-4 rounded-xl">
            <p className="text-[10px] text-amber-800 font-extrabold uppercase">अंतिम ऑडिट स्थिति</p>
            <h3 className="text-lg font-black text-amber-950 mt-1"> Verified (AG Audit)</h3>
          </div>
        </div>

        {/* Audit Transaction Logs Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-100 text-gray-700 text-xs font-bold border-b border-gray-200">
                <th className="p-3">दिनांक</th>
                <th className="p-3">विवरण / मद</th>
                <th className="p-3">भुगतान संस्था / एजेंसी</th>
                <th className="p-3 text-right">राशि (₹)</th>
              </tr>
            </thead>
            <tbody className="text-xs font-semibold text-gray-700 divide-y divide-gray-100">
              {logs.map((log, i) => (
                <tr key={i} className="hover:bg-slate-50/50 transition">
                  <td className="p-3 font-medium text-gray-400">{log.date}</td>
                  <td className="p-3">
                    <span className="font-black text-gray-900 block">{log.head}</span>
                    <span className="text-[10px] text-gray-400 font-medium">{log.desc}</span>
                  </td>
                  <td className="p-3 text-gray-500">डिजिटल ट्रेजरी / वेंडर कॉर्प</td>
                  <td className={`p-3 text-right font-black ${log.type === 'credit' ? 'text-[#012b07]' : 'text-red-600'}`}>{log.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}