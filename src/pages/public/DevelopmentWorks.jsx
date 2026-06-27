import { FileText, MapPin, Wrench, IndianRupee, Image as ImageIcon, ReceiptText, X, ArrowRightCircle } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Import local images to ensure they always load
import img102_before from '../../assets/works/102_before.jpg';
import img102_current from '../../assets/works/102_current.jpg';
import img103_before from '../../assets/works/103_before.jpg';
import img103_current from '../../assets/works/103_current.jpg';
import img104_before from '../../assets/works/104_before.jpg';
import img104_current from '../../assets/works/104_current.jpg';
import img105_before from '../../assets/works/105_before.jpg';
import img106_before from '../../assets/works/106_before.jpg';
import img106_current from '../../assets/works/106_current.jpg';
import img107_before from '../../assets/works/107_before.jpg';
import img107_current from '../../assets/works/107_current.jpg';
import img108_before from '../../assets/works/108_before.jpg';
import img108_current from '../../assets/works/108_current.jpg';
import img109_before from '../../assets/works/109_before.jpg';

export default function DevelopmentWorks() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [selectedWork, setSelectedWork] = useState(null); // Modal के लिए state

  // 8 प्रोजेक्ट्स का डेटा (Before/After Images और Transaction History के साथ)
  const works = [
    {
      id: "DW-102", title: "मुख्य मार्ग इंटरलॉकिंग सीमेंट रास्ता निर्माण",
      budget: 1250000, spent: 850000, remaining: 400000,
      status: "प्रगति पर", progress: 65, ward: "वार्ड नं. 2", date: "15-03-2026",
      images: {
        before: img102_before, // कच्चा रास्ता
        current: img102_current // इंटरलॉकिंग
      },
      transactions: [
        { date: "16-03-2026", amount: 500000, purpose: "सामग्री (ईंट, सीमेंट) की एडवांस पेमेंट" },
        { date: "05-04-2026", amount: 350000, purpose: "लेबर पेमेंट और बेस लेवलिंग" }
      ]
    },
    {
      id: "DW-103", title: "सामुदायिक भवन मरम्मत एवं सुदृढ़ीकरण",
      budget: 820000, spent: 820000, remaining: 0,
      status: "पूर्ण", progress: 100, ward: "वार्ड नं. 4", date: "10-01-2026",
      images: {
        before: img103_before, // जर्जर भवन
        current: img103_current // नया भवन
      },
      transactions: [
        { date: "12-01-2026", amount: 400000, purpose: "छत मरम्मत एवं प्लास्टर सामग्री" },
        { date: "20-02-2026", amount: 250000, purpose: "पेंटिंग और वायरिंग कार्य" },
        { date: "10-03-2026", amount: 170000, purpose: "अंतिम लेबर भुगतान एवं फिनिशिंग" }
      ]
    },
    {
      id: "DW-104", title: "वार्ड 1 और 3 में सोलर स्ट्रीट लाइट स्थापना",
      budget: 450000, spent: 180000, remaining: 270000,
      status: "प्रगति पर", progress: 40, ward: "मिश्रित वार्ड", date: "02-04-2026",
      images: {
        before: img104_before, // अंधेरी सड़क
        current: img104_current // पोल इंस्टालेशन
      },
      transactions: [
        { date: "05-04-2026", amount: 180000, purpose: "पोल और सोलर पैनल की खरीद (प्रथम किश्त)" }
      ]
    },
    {
      id: "DW-105", title: "प्राथमिक स्वास्थ्य केंद्र चारदीवारी निर्माण",
      budget: 600000, spent: 0, remaining: 600000,
      status: "स्वीकृत", progress: 0, ward: "वार्ड नं. 5", date: "Pending",
      images: {
        before: img105_before, // खुली जगह
        current: null // काम शुरू नहीं हुआ
      },
      transactions: []
    },
    {
      id: "DW-106", title: "गांव के मुख्य तालाब का सौंदर्यीकरण",
      budget: 1800000, spent: 1600000, remaining: 200000,
      status: "प्रगति पर", progress: 85, ward: "वार्ड नं. 1", date: "01-12-2025",
      images: {
        before: img106_before, // गंदा तालाब
        current: img106_current // साफ तालाब और सीढ़ियाँ
      },
      transactions: [
        { date: "10-12-2025", amount: 600000, purpose: "जल निकासी एवं गाद (Mud) सफाई" },
        { date: "15-02-2026", amount: 700000, purpose: "पक्की सीढ़ियों का निर्माण" },
        { date: "01-05-2026", amount: 300000, purpose: "पौधारोपण और रेलिंग का काम" }
      ]
    },
    {
      id: "DW-107", title: "प्राथमिक विद्यालय में स्मार्ट क्लासरूम",
      budget: 350000, spent: 350000, remaining: 0,
      status: "पूर्ण", progress: 100, ward: "वार्ड नं. 3", date: "20-11-2025",
      images: {
        before: img107_before, // पुरानी क्लास
        current: img107_current // स्मार्ट बोर्ड के साथ क्लास
      },
      transactions: [
        { date: "25-11-2025", amount: 200000, purpose: "स्मार्ट टीवी और कंप्यूटर सिस्टम" },
        { date: "15-12-2025", amount: 150000, purpose: "डेस्क, पेंटिंग और इंटरनेट सेटअप" }
      ]
    },
    {
      id: "DW-108", title: "वार्ड 6 में नाली एवं जल निकासी व्यवस्था",
      budget: 550000, spent: 100000, remaining: 450000,
      status: "प्रगति पर", progress: 20, ward: "वार्ड नं. 6", date: "10-05-2026",
      images: {
        before: img108_before,
        current: img108_current
      },
      transactions: [
        { date: "12-05-2026", amount: 100000, purpose: "जेसीबी मशीन से खुदाई और लेबर" }
      ]
    },
    {
      id: "DW-109", title: "पंचायत घर में आरओ (RO) वाटर प्लांट",
      budget: 250000, spent: 0, remaining: 250000,
      status: "स्वीकृत", progress: 0, ward: "मुख्य पंचायत परिसर", date: "Pending",
      images: {
        before: img109_before,
        current: null
      },
      transactions: []
    }
  ];

  const filteredWorks = filter === 'all' ? works : works.filter(w => w.status === filter);

  // Number Format Helper (Indian Currency)
  const formatMoney = (amount) => new Intl.NumberFormat('en-IN').format(amount);

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto animate-fadeIn select-none relative">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-[#012b07] bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4 mb-6">
          <div>
            <h2 className="text-xl font-black text-[#012b07] tracking-tight"><Wrench size={18} className="inline-block mr-1" /> विकास कार्य एवं परियोजनाएं</h2>
            <p className="text-xs text-gray-400 font-semibold mt-0.5">कार्यों की प्रगति, बिफोर/आफ्टर तस्वीरें और बजट का विवरण।</p>
          </div>

          {/* Status Filters */}
          <div className="flex flex-wrap bg-slate-100 p-1 rounded-xl text-xs font-bold gap-1">
            {['all', 'प्रगति पर', 'पूर्ण', 'स्वीकृत'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-2 rounded-lg cursor-pointer transition ${filter === status ? 'bg-[#012b07] text-white shadow-md' : 'text-gray-500 hover:text-gray-900 hover:bg-slate-200'}`}
              >
                {status === 'all' ? <><FileText size={16} className="inline-block mr-1" /> सभी कार्य</> : status}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredWorks.map((work) => (
            <div key={work.id} className="border border-gray-150 bg-white shadow-sm p-5 rounded-xl flex flex-col justify-between hover:shadow-lg hover:border-amber-300 transition duration-300">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] bg-slate-100 text-slate-800 px-2.5 py-1 rounded-md font-extrabold tracking-wider">{work.id}</span>
                  <span className={`text-[10px] font-black px-2.5 py-1 rounded-md ${work.status === 'पूर्ण' ? 'bg-emerald-100 text-emerald-900' : work.status === 'प्रगति पर' ? 'bg-amber-100 text-amber-900 animate-pulse' : 'bg-blue-100 text-blue-900'}`}>{work.status}</span>
                </div>
                <h4 className="text-sm font-black text-gray-900 mt-2 leading-tight">{work.title}</h4>
                <p className="text-[11px] text-gray-500 font-bold mt-1.5 flex items-center"><MapPin size={14} className="mr-1" /> {work.ward} | प्रारंभ: {work.date}</p>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex justify-between text-xs font-bold mb-1.5">
                  <span className="text-gray-600">कुल बजट: <span className="text-[#012b07]">₹{formatMoney(work.budget)}</span></span>
                  <span className="text-[#012b07] bg-emerald-50 px-2 py-0.5 rounded-sm">{work.progress}% पूर्ण</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden mb-4">
                  <div className="bg-gradient-to-r from-emerald-600 to-[#012b07] h-full transition-all duration-700" style={{ width: `${work.progress}%` }} />
                </div>

                {/* Details Button */}
                <button
                  onClick={() => setSelectedWork(work)}
                  className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-800 font-bold text-xs py-2 rounded-lg transition flex items-center justify-center gap-1 cursor-pointer"
                >
                  फंड डिटेल्स एवं तस्वीरें देखें <ArrowRightCircle size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Modal Overlay */}
      {selectedWork && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">

            {/* Modal Header */}
            <div className="bg-[#012b07] px-6 py-4 flex justify-between items-center shrink-0">
              <h3 className="text-white font-black text-sm md:text-base tracking-wide flex items-center"><Wrench size={18} className="mr-2 text-amber-400" /> {selectedWork.title}</h3>
              <button onClick={() => setSelectedWork(null)} className="text-white/70 hover:text-white transition cursor-pointer">
                <X size={24} />
              </button>
            </div>

            {/* Modal Body (Scrollable) */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/50">

              {/* Left Column: Images (Before / After) */}
              <div className="space-y-4">
                <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest flex items-center border-b border-gray-200 pb-2"><ImageIcon size={16} className="mr-1.5 text-blue-600" /> कार्य की स्थिति (तस्वीरें)</h4>

                <div className="space-y-3">
                  <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-150">
                    <p className="text-[10px] font-bold text-red-600 mb-1.5 uppercase">कार्य से पहले (Before)</p>
                    <img src={selectedWork.images.before} alt="Before" className="w-full h-40 object-cover rounded-lg" />
                  </div>

                  <div className="bg-white p-2 rounded-xl shadow-sm border border-gray-150">
                    <p className="text-[10px] font-bold text-emerald-600 mb-1.5 uppercase">{selectedWork.status === 'पूर्ण' ? 'कार्य के बाद (After)' : 'वर्तमान स्थिति (Current)'}</p>
                    {selectedWork.images.current ? (
                      <img src={selectedWork.images.current} alt="Current" className="w-full h-40 object-cover rounded-lg" />
                    ) : (
                      <div className="w-full h-40 bg-gray-100 flex items-center justify-center rounded-lg border border-dashed border-gray-300">
                        <span className="text-xs font-bold text-gray-400">कार्य अभी शुरू नहीं हुआ है</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Financials & History */}
              <div className="space-y-6">

                {/* Financial Summary */}
                <div>
                  <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest flex items-center border-b border-gray-200 pb-2 mb-3"><IndianRupee size={16} className="mr-1.5 text-amber-600" /> फंड एवं बजट विवरण</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white border border-gray-150 p-3 rounded-xl shadow-sm">
                      <p className="text-[10px] text-gray-500 font-bold">स्वीकृत बजट</p>
                      <p className="text-sm font-black text-gray-900">₹{formatMoney(selectedWork.budget)}</p>
                    </div>
                    <div className="bg-white border border-gray-150 p-3 rounded-xl shadow-sm">
                      <p className="text-[10px] text-gray-500 font-bold">अब तक खर्च</p>
                      <p className="text-sm font-black text-red-600">₹{formatMoney(selectedWork.spent)}</p>
                    </div>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-100 p-3 rounded-xl mt-3 flex justify-between items-center shadow-sm">
                    <span className="text-xs font-extrabold text-emerald-900">शेष फंड (Balance):</span>
                    <span className="text-sm font-black text-[#012b07]">₹{formatMoney(selectedWork.remaining)}</span>
                  </div>
                </div>

                {/* Transaction Logs */}
                <div>
                  <h4 className="text-xs font-black text-gray-800 uppercase tracking-widest flex items-center border-b border-gray-200 pb-2 mb-3"><ReceiptText size={16} className="mr-1.5 text-purple-600" /> ट्रांजैक्शन हिस्ट्री</h4>

                  {selectedWork.transactions.length > 0 ? (
                    <div className="bg-white border border-gray-150 rounded-xl overflow-hidden shadow-sm">
                      <table className="w-full text-left">
                        <thead className="bg-slate-100 border-b border-gray-200">
                          <tr>
                            <th className="p-2 text-[10px] font-black text-gray-600 uppercase">दिनांक</th>
                            <th className="p-2 text-[10px] font-black text-gray-600 uppercase">विवरण</th>
                            <th className="p-2 text-[10px] font-black text-gray-600 uppercase text-right">राशि</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {selectedWork.transactions.map((tx, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 transition">
                              <td className="p-2.5 text-[10px] font-bold text-gray-500 whitespace-nowrap">{tx.date}</td>
                              <td className="p-2.5 text-[11px] font-bold text-gray-800 leading-tight">{tx.purpose}</td>
                              <td className="p-2.5 text-[11px] font-black text-red-600 text-right whitespace-nowrap">- ₹{formatMoney(tx.amount)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="bg-white border border-dashed border-gray-200 p-6 rounded-xl text-center">
                      <p className="text-xs font-bold text-gray-400">अभी तक कोई भुगतान (Transaction) नहीं हुआ है।</p>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}