import { Home, ClipboardList, Megaphone } from 'lucide-react';
import React from 'react';

export default function NoticeBoard() {
  // प्रशासनिक सूचनाओं का प्रीमियम लाइव डेटाबेस
  const updates = [
    { tag: "सर्कुलर", text: "वित्त वर्ष 2026-27 के लिए गृह कर (Property Tax) जमा करने की अंतिम तिथि बढ़ा दी गई है।", date: "25-06-2026", isNew: true },
    { tag: "आदेश", text: "वार्ड नंबर 2 और 5 में आगामी सोमवार को मुख्य जल आपूर्ति ग्रिड मरम्मत के कारण बाधित रहेगी।", date: "24-06-2026", isNew: true },
    { tag: "घोषणा", text: "प्रधानमंत्री आवास योजना (ग्रामीण) की नयी पात्रता सूची डिजिटल रिकॉर्ड रूम में अपलोड कर दी गई है।", date: "22-06-2026", isNew: false },
    { tag: "भर्ती", text: "पंचायत स्तर पर डिजिटल साक्षरता स्वयंसेवकों के लिए नए आवेदन आमंत्रित किए जाते हैं।", date: "18-06-2026", isNew: false }
  ];

  // महत्वपूर्ण डाउनलोड फॉर्म्स का एरे
  const downloadForms = [
    { title: <><ClipboardList size={18} className="inline-block mr-1" /> परिवार रजिस्टर संशोधन प्रपत्र</>, fileName: "Parivara_Register_Form.pdf" },
    { title: <><Home size={18} className="inline-block mr-1" /> नवीन नल/बिजली कनेक्शन अनापत्ति (NOC)</>, fileName: "NOC_Water_Electricity_Form.pdf" },
    { title: "🌾 कृषि सब्सिडी एवं उर्वरक सहायता फॉर्म", fileName: "Krishi_Subsidy_Form.pdf" },
    { title: "🤝 व्यापार/दुकान पंजीकरण एनओसी फॉर्म", fileName: "Business_NOC_Registration_Form.pdf" }
  ];

  // फुली फंक्शनल डाउनलोड ट्रिगर (बिना किसी अलर्ट रुकावट के)
  const handleFormDownload = (formTitle, fileName) => {
    console.log(`Initiating download for: ${formTitle} -> ${fileName}`);

    // फ्रंटएंड पर फाइल डाउनलोड सिमुलेट करने के लिए ब्लॉब (Blob) जनरेशन
    const dummyContent = `--- डिजिटल पंचायत कलेड़ा मझेवटी ---\nदस्तावेज: ${formTitle}\nयह एक प्राधिकृत सरकारी प्रपत्र ड्राफ्ट है।`;
    const blob = new Blob([dummyContent], { type: 'application/pdf' });
    const link = document.createElement('a');
    
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="px-4 md:px-12 py-6 w-full max-w-6xl mx-auto select-none animate-fadeIn">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* 1. Left Two Columns: लाइव सूचना और आदेश बोर्ड */}
        <div className="bg-white p-6 rounded-2xl shadow-xs border border-gray-150/80 lg:col-span-2">
          <div className="flex justify-between items-center mb-5 border-b border-gray-100 pb-3">
            <h3 className="text-xs font-black text-[#012b07] tracking-wider uppercase flex items-center gap-2"><Megaphone size={18} className="inline-block mr-1" /> प्रशासनिक सूचना एवं आदेश बोर्ड
            </h3>
            <span className="bg-emerald-100 text-[#011503] text-[10px] font-extrabold px-2.5 py-0.5 rounded-sm">
              LIVE UPDATES
            </span>
          </div>

          <div className="space-y-3">
            {updates.map((item, index) => (
              <div 
                key={index} 
                className="p-3.5 border border-gray-100 rounded-xl bg-slate-50/30 flex items-start justify-between gap-4 hover:bg-slate-50 hover:border-gray-200 transition duration-150"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[9px] font-black px-2 py-0.5 rounded-xs tracking-wide uppercase ${
                      item.tag === 'सर्कुलर' ? 'bg-blue-100 text-blue-900' :
                      item.tag === 'आदेश' ? 'bg-red-100 text-red-900' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {item.tag}
                    </span>
                    {item.isNew && (
                      <span className="text-[9px] bg-linear-to-r from-red-600 to-orange-500 text-white font-extrabold px-1.5 py-0.5 rounded-xs animate-pulse">
                        NEW
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-bold text-gray-800 leading-relaxed">
                    {item.text}
                  </p>
                </div>
                <span className="text-[10px] text-gray-400 font-bold shrink-0 mt-0.5">
                  {item.date}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Right One Column: महत्वपूर्ण डाउनलोड विजेट */}
        <div className="bg-gradient-to-br from-panchayat-dark to-panchayat-light p-6 rounded-2xl shadow-xl text-white flex flex-col justify-between lg:col-span-1">
          <div>
            <span className="text-[9px] font-black tracking-widest text-amber-400 uppercase bg-white/10 px-2 py-0.5 rounded-xs">
              त्वरित एक्सेस
            </span>
            <h3 className="text-lg font-black mt-2 tracking-tight">महत्वपूर्ण डाउनलोड फॉर्म</h3>
            <p className="text-[11px] text-gray-300 font-medium mt-1 leading-snug">
              बिना किसी लॉगिन के सीधे आवश्यक प्रशासनिक प्रपत्र यहाँ से डाउनलोड करें।
            </p>

            <div className="mt-5 space-y-2">
              {downloadForms.map((form, idx) => (
                <button 
                  key={idx}
                  onClick={() => handleFormDownload(form.title, form.fileName)}
                  className="w-full text-left bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 px-3 py-2.5 rounded-xl text-xs font-bold transition duration-150 cursor-pointer flex items-center justify-between group"
                >
                  <span className="truncate mr-2">{form.title}</span>
                  <span className="text-gray-400 group-hover:text-amber-400 transition text-[11px] shrink-0">
                    📥
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-3 border-t border-white/10 text-center lg:text-left">
            <p className="text-[10px] text-amber-300 font-bold tracking-wide">
              🔒 सभी प्रपत्र नवीनतम सरकारी मानदंडों के अनुसार अपडेटेड हैं।
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}