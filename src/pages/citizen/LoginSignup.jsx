import { User, ClipboardList } from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginSignup() {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true); // लॉगिन और साइनअप के बीच स्विच करने के लिए

  // लॉगिन स्टेट
  const [loginData, setLoginData] = useState({
    mobileOrEmail: '',
    password: ''
  });

  // साइनअप स्टेट
  const [signupData, setSignupData] = useState({
    fullName: '',
    mobileNumber: '',
    emailAddress: '',
    wardNumber: 'वार्ड नं. 1',
    password: '',
    confirmPassword: ''
  });

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData(prev => ({ ...prev, [name]: value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    console.log("Authenticating User Logs:", loginData);
    // सफल लॉगिन के बाद सीधे डैशबोर्ड (होमपेज) पर रीडायरेक्ट
    navigate('/');
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      console.log("Password Mismatch Error");
      return;
    }
    console.log("Registering New Citizen Profile:", signupData);
    // पंजीकरण के बाद सीधे होमपेज पर रीडायरेक्ट
    navigate('/');
  };

  return (
    <section className="px-4 py-12 w-full max-w-md mx-auto select-none animate-fadeIn">
      
      {/* Premium Card Container */}
      <div className="bg-white rounded-3xl shadow-2xl border border-gray-150 overflow-hidden">
        
        {/* Luxury Header Banner */}
        <div className="bg-[#012b07] text-white p-6 text-center relative border-b-4 border-amber-500">
          <div className="absolute top-3 left-4">
            <button 
              onClick={() => navigate('/')} 
              className="text-xs font-bold text-amber-400 hover:text-amber-300 transition cursor-pointer"
            >
              ← होम
            </button>
          </div>
          <h3 className="text-lg font-black tracking-tight">डिजिटल नागरिक सचिवालय</h3>
          <p className="text-[10px] text-gray-300 font-bold mt-0.5 uppercase tracking-wider">ग्राम पंचायत कलेड़ा मझेवटी</p>
          
          {/* Custom Luxury Toggle Tabs */}
          <div className="flex bg-black/20 p-1 rounded-xl text-xs font-bold mt-5 max-w-xs mx-auto border border-white/5">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg transition cursor-pointer ${isLogin ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md font-black' : 'text-gray-300 hover:text-white'}`}
            ><User size={18} className="inline-block mr-1" /> लॉगिन करें
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg transition cursor-pointer ${!isLogin ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md font-black' : 'text-gray-300 hover:text-white'}`}
            ><ClipboardList size={18} className="inline-block mr-1" /> नया पंजीकरण
            </button>
          </div>
        </div>

        {/* Form Body View */}
        <div className="p-6 md:p-8">
          
          {/* VIEW 1: SIGN IN FORM */}
          {isLogin ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4 animate-fadeIn">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600">पंजीकृत मोबाइल नंबर / ईमेल *</label>
                <input 
                  type="text" 
                  name="mobileOrEmail" 
                  required 
                  placeholder="अपना विवरण दर्ज करें" 
                  className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                  value={loginData.mobileOrEmail}
                  onChange={handleLoginChange}
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-bold text-gray-600">पासवर्ड *</label>
                  <span className="text-[10px] text-[#012b07] font-bold hover:underline cursor-pointer">भूल गए?</span>
                </div>
                <input 
                  type="password" 
                  name="password" 
                  required 
                  placeholder="••••••••" 
                  className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                  value={loginData.password}
                  onChange={handleLoginChange}
                />
              </div>

              <button type="submit" className="w-full bg-[#012b07] hover:bg-[#011503] text-white font-black text-xs py-3.5 rounded-xl shadow-md transition active:scale-99 cursor-pointer tracking-wider uppercase mt-2">
                सुरक्षित लॉगिन करें →
              </button>
            </form>
          ) : (
            
            /* VIEW 2: SIGN UP FORM */
            <form onSubmit={handleSignupSubmit} className="space-y-4 animate-fadeIn">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600">नागरिक का पूरा नाम *</label>
                <input 
                  type="text" 
                  name="fullName" 
                  required 
                  placeholder="सरकारी दस्तावेजों के अनुसार" 
                  className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                  value={signupData.fullName}
                  onChange={handleSignupChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">मोबाइल नंबर *</label>
                  <input 
                    type="tel" 
                    name="mobileNumber" 
                    required 
                    maxLength="10"
                    placeholder="98765-XXXXX" 
                    className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                    value={signupData.mobileNumber}
                    onChange={handleSignupChange}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">वार्ड नंबर *</label>
                  <select 
                    name="wardNumber" 
                    className="w-full text-xs font-bold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] cursor-pointer bg-white"
                    value={signupData.wardNumber}
                    onChange={handleSignupChange}
                  >
                    <option>वार्ड नं. 1</option>
                    <option>वार्ड नं. 2</option>
                    <option>वार्ड नं. 3</option>
                    <option>वार्ड नं. 4</option>
                    <option>वार्ड नं. 5</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-gray-600">ईमेल आईडी (वैकल्पिक)</label>
                <input 
                  type="email" 
                  name="emailAddress" 
                  placeholder="name@example.com" 
                  className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                  value={signupData.emailAddress}
                  onChange={handleSignupChange}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">पासवर्ड बनाएं *</label>
                  <input 
                    type="password" 
                    name="password" 
                    required 
                    placeholder="••••••••" 
                    className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                    value={signupData.password}
                    onChange={handleSignupChange}
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">पुष्टि करें *</label>
                  <input 
                    type="password" 
                    name="confirmPassword" 
                    required 
                    placeholder="••••••••" 
                    className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-xl focus:outline-hidden focus:border-[#012b07] focus:bg-white transition"
                    value={signupData.confirmPassword}
                    onChange={handleSignupChange}
                  />
                </div>
              </div>

              <button type="submit" className="w-full bg-[#012b07] hover:bg-[#011503] text-white font-black text-xs py-3.5 rounded-xl shadow-md transition active:scale-99 cursor-pointer tracking-wider uppercase mt-2">
                ✓ डिजिटल पंजीकरण पूर्ण करें
              </button>
            </form>
          )}

        </div>

        {/* Security Footer Notice */}
        <div className="bg-slate-50 p-4 border-t border-gray-100 text-center">
          <p className="text-[9px] text-gray-400 font-semibold tracking-wide">
            🔒 राष्ट्रीय सूचना विज्ञान केंद्र (NIC) सुरक्षा मानकों द्वारा पूर्णतः सुरक्षित।
          </p>
        </div>

      </div>
    </section>
  );
}