import { Wrench, ClipboardList, BarChart3, ShieldCheck, Megaphone, IndianRupee } from 'lucide-react';
import AdminAnalytics from './AdminAnalytics';
import DevelopmentAdmin from './DevelopmentAdmin';
import TenderAdmin from './TenderAdmin';
import ComplaintAdmin from './ComplaintAdmin';
import RecordRoomAdmin from './RecordRoomAdmin';
import CertificateAdmin from './CertificateAdmin';

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeModule, setActiveModule] = useState('dashboard');

  // डमी एडमिन डेटा
  const adminInfo = {
    name: "श्री राजेश्वर ठाकुर",
    role: "पंचायत सचिव (Admin)",
    lastLogin: "25 जून 2026, 09:15 AM"
  };

  // डमी एनालिटिक्स
  const stats = [
    { title: "कुल प्राप्त आवेदन", count: "1,245", icon: "📁", color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100" },
    { title: "लंबित प्रमाण पत्र", count: "34", icon: "⏳", color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100" },
    { title: "सक्रिय विकास कार्य", count: "12", icon: <Wrench size={18} />, color: "text-[#02420b]", bg: "bg-emerald-50", border: "border-emerald-100" },
    { title: "खुली शिकायतें", count: "8", icon: "💬", color: "text-red-600", bg: "bg-red-50", border: "border-red-100" }
  ];

  // डमी पेंडिंग सर्टिफिकेट लिस्ट
  const [pendingApps, setPendingApps] = useState([
    { id: "APP-0991", name: "सुमित कुमार", type: "आय प्रमाण पत्र", date: "24-06-2026", status: "Pending" },
    { id: "APP-0992", name: "मीना देवी", type: "परिवार रजिस्टर", date: "23-06-2026", status: "Pending" },
    { id: "APP-0993", name: "राजू राम", type: "जाति प्रमाण पत्र", date: "22-06-2026", status: "Pending" }
  ]);

  // अप्रूवल/रिजेक्ट हैंडलर (बिना अलर्ट के)
  const handleAction = (id, actionType) => {
    console.log(`Application ${id} has been ${actionType}`);
    // UI से उस रो (row) को हटा दें
    setPendingApps(pendingApps.filter(app => app.id !== id));
  };

  return (
    <section className="px-4 md:px-6 lg:px-12 py-8 w-full max-w-[1400px] mx-auto select-none animate-fadeIn flex flex-col lg:flex-row gap-6">
      
      {/* Left Sidebar Menu */}
      <div className="w-full lg:w-1/4 xl:w-1/5 space-y-6">
        
        {/* Admin ID Card */}
        <div className="bg-[#012b07] p-6 rounded-2xl shadow-xl text-center border-b-4 border-amber-500">
          <div className="w-16 h-16 mx-auto rounded-full border-2 border-amber-400 bg-white flex items-center justify-center text-2xl mb-3 shadow-md"><ShieldCheck size={18} /></div>
          <h3 className="text-sm font-black text-white">{adminInfo.name}</h3>
          <p className="text-[10px] font-bold text-amber-400 uppercase tracking-widest mt-1">{adminInfo.role}</p>
        </div>

        {/* Sidebar Nav */}
        <div className="bg-white p-4 rounded-2xl shadow-xl border border-gray-150 space-y-1.5">
          {[
            { id: 'dashboard', icon: <BarChart3 size={18} />, label: 'मुख्य डैशबोर्ड' },
            { id: 'certificates', icon: <ClipboardList size={18} />, label: 'प्रमाण पत्र प्रबंधन' },
            { id: 'development', icon: '🚧', label: 'विकास कार्य (Projects)' },
            { id: 'finance', icon: <IndianRupee size={18} />, label: 'वित्तीय बजट एवं ऑडिट' },
            { id: 'complaints', icon: '⚖️', label: 'शिकायत निवारण' },
            { id: 'notices', icon: <Megaphone size={18} />, label: 'सूचना एवं टेंडर' },
            { id: 'records', icon :'' , label : 'रिकॉर्ड रूम'}
          ].map((module) => (
            <button
              key={module.id}
              onClick={() => setActiveModule(module.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition duration-200 cursor-pointer ${
                activeModule === module.id 
                  ? 'bg-emerald-50 text-[#011503] border border-emerald-200 shadow-sm' 
                  : 'text-gray-500 hover:bg-slate-50 hover:text-[#012b07]'
              }`}
            >
              <span className="text-base">{module.icon}</span>
              {module.label}
            </button>
          ))}
        </div>
      </div>

      {/* Right Content Area (Admin Workspace) */}
      <div className="w-full lg:w-3/4 xl:w-4/5 space-y-6">
        
        {/* Top Header Panel */}
        <div className="bg-white rounded-2xl p-5 shadow-xl border border-gray-150 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-black text-[#012b07] tracking-tight">नियंत्रण कक्ष (Control Room)</h2>
            <p className="text-[10px] text-gray-400 font-bold mt-0.5 tracking-wide">
              अंतिम लॉगिन: {adminInfo.lastLogin} | आईपी: 192.168.1.1 (Secure)
            </p>
          </div>
          <div className="flex gap-3">
            <button className="bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold px-4 py-2 rounded-lg transition cursor-pointer">
              🔔 अलर्ट्स <span className="bg-red-500 text-white px-1.5 py-0.5 rounded-full text-[9px] ml-1">3</span>
            </button>
            <button onClick={() => navigate('/')} className="bg-red-50 hover:bg-red-100 text-red-700 text-xs font-bold px-4 py-2 rounded-lg transition cursor-pointer border border-red-200">
              लॉगआउट
            </button>
          </div>
        </div>
 {activeModule === 'finance' && <AdminAnalytics />}
{activeModule === 'development' && <DevelopmentAdmin />}
{activeModule === 'notices' && <TenderAdmin />}
{activeModule === 'complaints' && <ComplaintAdmin />}
{activeModule === 'certificates' && <CertificateAdmin />}
{activeModule === 'records' && <RecordRoomAdmin />}

        {activeModule === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Analytics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, i) => (
                <div key={i} className={`p-5 rounded-2xl border ${stat.bg} ${stat.border} flex items-center justify-between shadow-xs transition hover:shadow-md`}>
                  <div>
                    <p className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">{stat.title}</p>
                    <h3 className={`text-2xl font-black mt-1 ${stat.color}`}>{stat.count}</h3>
                  </div>
                  <div className="text-3xl opacity-80">{stat.icon}</div>
                </div>
              ))}
            </div>

            {/* Live Pending Actions Table */}
            <div className="bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden">
              <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50/50">
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                  ⚡ त्वरित कार्यवाही (Pending Approvals)
                </h3>
                <button className="text-[10px] text-[#012b07] font-bold hover:underline cursor-pointer">सभी देखें →</button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white text-gray-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-gray-100">
                      <th className="p-4">आवेदन संख्या</th>
                      <th className="p-4">आवेदक का नाम</th>
                      <th className="p-4">सेवा प्रकार</th>
                      <th className="p-4">आवेदन तिथि</th>
                      <th className="p-4 text-right">कार्यवाही (Action)</th>
                    </tr>
                  </thead>
                  <tbody className="text-xs font-semibold text-gray-700 divide-y divide-gray-50">
                    {pendingApps.length > 0 ? (
                      pendingApps.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50/70 transition">
                          <td className="p-4 font-black text-[#012b07]">{app.id}</td>
                          <td className="p-4">{app.name}</td>
                          <td className="p-4">
                            <span className="bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md text-[10px] font-bold">
                              {app.type}
                            </span>
                          </td>
                          <td className="p-4 text-gray-400">{app.date}</td>
                          <td className="p-4 flex justify-end gap-2">
                            <button 
                              onClick={() => handleAction(app.id, 'Approved')}
                              className="bg-[#02420b] hover:bg-[#012b07] text-white px-3 py-1.5 rounded-md text-[10px] font-black transition shadow-sm cursor-pointer"
                            >
                              ✓ स्वीकृत
                            </button>
                            <button 
                              onClick={() => handleAction(app.id, 'Rejected')}
                              className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-3 py-1.5 rounded-md text-[10px] font-black transition cursor-pointer"
                            >
                              ✕ रद्द
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="p-8 text-center text-gray-400 font-bold text-xs">
                          🎉 कोई लंबित आवेदन नहीं है! सभी कार्य पूर्ण हो चुके हैं।
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Placeholder for other modules
        {activeModule !== 'dashboard' && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-12 text-center animate-fadeIn">
            <div className="text-4xl mb-4">🛠️</div>
            <h3 className="text-lg font-black text-slate-800">मॉड्यूल प्रगति पर है</h3>
            <p className="text-xs text-gray-400 font-bold mt-2">
              यह '{activeModule}' मॉड्यूल अभी डेवलपमेंट फेज़ में है। डेटाबेस जुड़ने पर यह लाइव हो जाएगा।
            </p>
          </div>
        )} */}

      </div>
    </section>
  );
}