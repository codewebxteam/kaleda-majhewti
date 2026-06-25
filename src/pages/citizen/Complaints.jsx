import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Complaints() {
  const navigate = useNavigate();
  const [complaintForm, setComplaintForm] = useState({ name: '', title: '', ward: 'वार्ड नं. 1', text: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Complaint Submitted Securely:", complaintForm);
    alert("✓ शिकायत सुरक्षित रूप से दर्ज कर ली गई है। शीघ्र ही नोडल अधिकारी द्वारा कार्रवाई की जाएगी।");
    navigate('/');
  };

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-4xl mx-auto animate-fadeIn select-none">
      <div className="mb-5">
        <button onClick={() => navigate('/')} className="text-xs font-bold text-emerald-800 bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer">← मुख्य पृष्ठ</button>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 p-6 md:p-8">
        <div className="border-b border-gray-100 pb-3 mb-5">
          <h2 className="text-xl font-black text-panchayat-dark tracking-tight">💬 नागरिक शिकायत निवारण सेल</h2>
          <p className="text-xs text-gray-400 font-semibold mt-0.5">अपनी समस्याएं या शिकायतें सीधे पंचायत प्रशासन को भेजें। सभी आवेदन गोपनीय रखे जाते हैं।</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600">आपका नाम *</label>
              <input type="text" required placeholder="अपना नाम लिखें" className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-emerald-700 transition" value={complaintForm.name} onChange={(e) => setComplaintForm({...complaintForm, name: e.target.value})} />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-bold text-gray-600">शिकायत का मुख्य विषय *</label>
              <input type="text" required placeholder="उदाहरण: स्ट्रीट लाइट बंद होने के संदर्भ में" className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-emerald-700 transition" value={complaintForm.title} onChange={(e) => setComplaintForm({...complaintForm, title: e.target.value})} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">संबंधित वार्ड नंबर *</label>
            <select className="w-full text-xs font-bold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-emerald-700 cursor-pointer" value={complaintForm.ward} onChange={(e) => setComplaintForm({...complaintForm, ward: e.target.value})}>
              <option>वार्ड नं. 1</option>
              <option>वार्ड नं. 2</option>
              <option>वार्ड नं. 3</option>
              <option>वार्ड नं. 4</option>
              <option>वार्ड नं. 5</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-gray-600">शिकायत का संपूर्ण विवरण *</label>
            <textarea required rows="4" placeholder="अपनी समस्या विस्तार से यहाँ लिखें ताकि सटीक कार्रवाई की जा सके..." className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-emerald-700 transition resize-none" value={complaintForm.text} onChange={(e) => setComplaintForm({...complaintForm, text: e.target.value})} />
          </div>

          <button type="submit" className="w-full bg-red-700 hover:bg-red-800 text-white font-black text-xs py-3.5 rounded-lg shadow-md transition active:scale-99 tracking-wider uppercase cursor-pointer">
            ✓ शिकायत दर्ज करें
          </button>
        </form>
      </div>
    </section>
  );
}