import { AlertTriangle, IndianRupee } from 'lucide-react';
import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function OnlineTenders() {
  const navigate = useNavigate();

  const tenders = [
    { reference: "NIT-2026/04", title: "पंचायत क्षेत्र में जल जीवन मिशन के तहत पाइपलाइन बिछाने हेतु निविदा", value: <><IndianRupee size={18} className="inline-block mr-1" /> 15,40,000</>, lastDate: "12-07-2026", documentFee: <><IndianRupee size={18} className="inline-block mr-1" /> 500</> },
    { reference: "NIT-2026/05", title: "कलेड़ा मझेवटी स्कूल खेल मैदान चारदीवारी और समतलीकरण कार्य", value: <><IndianRupee size={18} className="inline-block mr-1" /> 6,80,000</>, lastDate: "20-07-2026", documentFee: <><IndianRupee size={18} className="inline-block mr-1" /> 200</> }
  ];

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-[#012b07] bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="border-b border-gray-100 pb-3 mb-5">
          <h2 className="text-xl font-black text-[#012b07] tracking-tight">📑 ई-टेंडरिंग एवं ऑनलाइन निविदाएं</h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">पंचायत के सभी टेंडर पारदर्शी और डिजिटल माध्यम से आवंटित किए जाते हैं।</p>
        </div>

        <div className="space-y-4">
          {tenders.map((tender) => (
            <div key={tender.reference} className="p-4 border border-gray-100 rounded-xl bg-slate-50/30 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-amber-200 transition">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] bg-amber-100 text-amber-900 font-black px-2 py-0.5 rounded-sm">{tender.reference}</span>
                  <span className="text-[10px] font-bold text-red-600"><AlertTriangle size={18} className="inline-block mr-1" /> अंतिम तिथि: {tender.lastDate}</span>
                </div>
                <h4 className="text-xs font-black text-gray-900 max-w-2xl leading-snug">{tender.title}</h4>
                <p className="text-[10px] text-gray-400 font-bold">अनुमानित लागत: <span className="text-gray-800">{tender.value}</span> | प्रपत्र शुल्क: {tender.documentFee}</p>
              </div>
              <button onClick={() => alert('टेंडर डॉक्यूमेंट डाउनलोड हो रहा है...')} className="bg-[#012b07] hover:bg-[#02420b] text-white text-xs font-bold py-2 px-4 rounded-lg cursor-pointer shadow-xs transition shrink-0">
                📥 डाउनलोड प्रपत्र
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}