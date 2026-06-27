import { XCircle, ShieldCheck } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Mock Authentication (बाद में इसे Backend API से रिप्लेस करेंगे)
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      // ब्राउज़र में एडमिन का सेशन सेव करें
      localStorage.setItem('isAdminLoggedIn', 'true');
      localStorage.setItem('adminName', 'श्री राजेश्वर ठाकुर');
      
      console.log("Admin Authenticated Successfully");
      navigate('/admin'); // सीधे एडमिन डैशबोर्ड पर भेजें
    } else {
      setError(<><XCircle size={18} className="inline-block mr-1" /> गलत यूजरनेम या पासवर्ड। कृपया पुनः प्रयास करें।</>);
    }
  };

  return (
    <section className="px-4 py-16 w-full min-h-[70vh] flex items-center justify-center select-none animate-fadeIn bg-slate-50/50">
      
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-150 overflow-hidden w-full max-w-sm relative">
        
        {/* Luxury Top Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-600 to-red-800" />
        
        <div className="p-8">
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto bg-red-50 border border-red-100 text-red-700 rounded-2xl flex items-center justify-center text-2xl shadow-sm mb-3"><ShieldCheck size={18} /></div>
            <h2 className="text-lg font-black text-[#012b07] tracking-tight">प्राधिकृत पहुँच (Admin Only)</h2>
            <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase tracking-widest">नियंत्रण कक्ष लॉगिन</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-[10px] font-bold p-3 rounded-lg text-center mb-4 border border-red-100 animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600">प्रशासनिक यूजरनेम (ID)</label>
              <input 
                type="text" 
                required 
                placeholder="उदा: admin" 
                className="w-full text-xs font-semibold px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-red-700 focus:bg-white transition"
                onChange={(e) => setCredentials({...credentials, username: e.target.value})}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600">सुरक्षा पासवर्ड</label>
              <input 
                type="password" 
                required 
                placeholder="••••••••" 
                className="w-full text-xs font-semibold px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-red-700 focus:bg-white transition"
                onChange={(e) => setCredentials({...credentials, password: e.target.value})}
              />
            </div>

            <button type="submit" className="w-full bg-red-700 hover:bg-red-800 text-white font-black text-xs py-3.5 rounded-xl shadow-md transition active:scale-99 cursor-pointer tracking-widest uppercase mt-2">
              सुरक्षित लॉगिन
            </button>
          </form>

          <button onClick={() => navigate('/')} className="w-full text-center text-[10px] font-bold text-gray-400 hover:text-gray-700 mt-5 transition cursor-pointer">
            ← मुख्य पृष्ठ पर लौटें
          </button>
        </div>
      </div>
    </section>
  );
}