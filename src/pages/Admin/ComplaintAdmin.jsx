import React, { useState } from 'react';

export default function ComplaintAdmin() {
  const [complaints, setComplaints] = useState([
    { id: "CMP-405", name: "सुमित कुमार", ward: "वार्ड नं. 2", category: "जल आपूर्ति", desc: "पाइपलाइन लीकेज हो रही है", date: "24-06-2026", status: "Pending" },
    { id: "CMP-406", name: "रमेश चंद", ward: "वार्ड नं. 5", category: "स्ट्रीट लाइट", desc: "खंभा नंबर 42 की लाइट खराब है", date: "23-06-2026", status: "Under Process" },
    { id: "CMP-407", name: "मीना देवी", ward: "वार्ड नं. 1", category: "सड़क", desc: "मुख्य मार्ग पर गड्ढे", date: "20-06-2026", status: "Resolved" }
  ]);

  const handleStatusChange = (id, newStatus) => {
    setComplaints(complaints.map(cmp => cmp.id === id ? { ...cmp, status: newStatus } : cmp));
    console.log(`Complaint ${id} status updated to ${newStatus}`);
  };

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      <h2 className="text-xl font-black text-panchayat-dark tracking-tight mb-4">⚖️ शिकायत निवारण (Complaint Management)</h2>
      
      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-slate-50/50">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider">नागरिक शिकायत रजिस्टर</h3>
          <span className="bg-red-100 text-red-800 text-[10px] font-bold px-3 py-1 rounded-full">Total: {complaints.length}</span>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white text-gray-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-gray-100">
                <th className="p-4">शिकायत ID</th>
                <th className="p-4">विवरण</th>
                <th className="p-4">श्रेणी</th>
                <th className="p-4">वर्तमान स्थिति (Status)</th>
              </tr>
            </thead>
            <tbody className="text-xs font-semibold text-gray-700 divide-y divide-gray-50">
              {complaints.map((cmp) => (
                <tr key={cmp.id} className="hover:bg-slate-50/70 transition">
                  <td className="p-4">
                    <span className="font-black text-panchayat-dark block">{cmp.id}</span>
                    <span className="text-[10px] text-gray-400">{cmp.date}</span>
                  </td>
                  <td className="p-4">
                    <span className="font-bold text-gray-900 block">{cmp.name} ({cmp.ward})</span>
                    <span className="text-[10px] text-gray-500">{cmp.desc}</span>
                  </td>
                  <td className="p-4">
                    <span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-md text-[10px] font-bold">{cmp.category}</span>
                  </td>
                  <td className="p-4">
                    {/* Live Status Dropdown */}
                    <select 
                      value={cmp.status}
                      onChange={(e) => handleStatusChange(cmp.id, e.target.value)}
                      className={`text-[10px] font-black px-3 py-1.5 rounded-lg border-2 cursor-pointer outline-hidden transition ${
                        cmp.status === 'Resolved' ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                        cmp.status === 'Under Process' ? 'bg-amber-50 text-amber-800 border-amber-200' :
                        'bg-red-50 text-red-800 border-red-200'
                      }`}
                    >
                      <option value="Pending">लंबित (Pending)</option>
                      <option value="Under Process">प्रक्रिया में (Under Process)</option>
                      <option value="Resolved">निस्तारित (Resolved)</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}