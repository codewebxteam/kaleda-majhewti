import { Search } from 'lucide-react';
import React, { useState } from 'react';

export default function CertificateAdmin() {
  const [search, setSearch] = useState('');

  const certificates = [
    { id: "CERT-901", name: "अमित कुमार", type: "आय प्रमाण पत्र", status: "Approved", issueDate: "20-06-2026" },
    { id: "CERT-902", name: "सोनिया देवी", type: "जाति प्रमाण पत्र", status: "Approved", issueDate: "18-06-2026" },
    { id: "CERT-903", name: "राहुल शर्मा", type: "चरित्र प्रमाण पत्र", status: "Rejected", issueDate: "15-06-2026" },
  ];

  const filteredData = certificates.filter(c => c.id.includes(search) || c.name.includes(search));

  return (
    <div className="space-y-6 animate-fadeIn w-full">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
        <h2 className="text-xl font-black text-[#012b07] tracking-tight">📜 प्रमाण पत्र मास्टर डेटाबेस</h2>
        <input 
          type="text" 
          placeholder=<><Search size={18} className="inline-block mr-1" /> ID या नाम से खोजें...</> 
          className="text-xs font-semibold px-4 py-2 border border-gray-200 bg-white rounded-lg focus:outline-hidden focus:border-[#012b07] shadow-sm w-full sm:w-64"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-gray-400 text-[10px] font-extrabold uppercase tracking-widest border-b border-gray-100">
              <th className="p-4">Certificate ID</th>
              <th className="p-4">आवेदक</th>
              <th className="p-4">प्रमाण पत्र</th>
              <th className="p-4">निर्णय तिथि</th>
              <th className="p-4">स्थिति</th>
            </tr>
          </thead>
          <tbody className="text-xs font-semibold text-gray-700 divide-y divide-gray-50">
            {filteredData.map((cert) => (
              <tr key={cert.id} className="hover:bg-slate-50/70 transition">
                <td className="p-4 font-black text-[#012b07]">{cert.id}</td>
                <td className="p-4">{cert.name}</td>
                <td className="p-4"><span className="bg-slate-100 text-slate-700 px-2 py-1 rounded-md text-[10px] font-bold">{cert.type}</span></td>
                <td className="p-4 text-gray-400">{cert.issueDate}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-md text-[10px] font-black ${cert.status === 'Approved' ? 'bg-emerald-100 text-[#012b07]' : 'bg-red-100 text-red-800'}`}>
                    {cert.status === 'Approved' ? '✓ स्वीकृत' : '✕ रद्द'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}