import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  Home, Users, FileText, Wrench, Landmark, 
  AlertCircle, HardDrive, PhoneCall, Mail, MapPin, 
  User, Globe, ChevronDown, ShieldCheck
} from 'lucide-react';
import logo from "../../assets/logo.png";
import digitalindia from "../../assets/digitalindia1.png";
export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const [activeNav, setActiveNav] = useState('होम');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('HI');

  const navItems = [
    { name: 'होम', path: '/', icon: <Home size={16} className="mr-1.5" /> },
    { name: 'हमारी पंचायत', path: '/panchayat', icon: <Users size={16} className="mr-1.5" /> },
    { name: 'नागरिक सेवाएं', path: '/apply', icon: <ShieldCheck size={16} className="mr-1.5" /> },
    { name: 'विकास कार्य', path: '/development', icon: <Wrench size={16} className="mr-1.5" /> },
    { name: 'ऑनलाइन टेंडर', path: '/tenders', icon: <FileText size={16} className="mr-1.5" /> },
    { name: 'ग्राम सभा / बैठक', path: '/meetings', icon: <Users size={16} className="mr-1.5" /> },
    { name: 'वित्तीय पारदर्शिता', path: '/finance', icon: <Landmark size={16} className="mr-1.5" /> },
    { name: 'शिकायतें', path: '/complaints', icon: <AlertCircle size={16} className="mr-1.5" /> },
    { name: 'डिजिटल रिकॉर्ड रूम', path: '/records', icon: <HardDrive size={16} className="mr-1.5" /> },
    { name: 'युवा एवं समुदाय', path: '/community', icon: <Users size={16} className="mr-1.5" /> },
    { name: 'संपर्क करें', path: '/contact', icon: <PhoneCall size={16} className="mr-1.5" /> }
  ];

  // URL पाथ बदलने पर ऑटोमैटिक एक्टिव स्टेट सेट करने के लिए इफेक्ट
  useEffect(() => {
    const currentPath = location.pathname;
    const matchingItem = navItems.find(item => item.path === currentPath);
    if (matchingItem) {
      setActiveNav(matchingItem.name);
    }
  }, [location.pathname]);

  const handleNavClick = (item) => {
    setActiveNav(item.name);
    setIsMobileMenuOpen(false);
    navigate(item.path); // नए पेज पर रीडायरेक्ट
  };

  return (
    <header className="w-full bg-white relative z-50 select-none font-sans shadow-md">
      
      {/* Main Header Area (White Background) */}
      <div className="px-4 lg:px-12 py-3 lg:py-5 flex flex-col xl:flex-row justify-between items-center bg-white gap-4">
        
        {/* Left: Emblems, Logo & Titles */}
        <div className="flex items-center gap-3 lg:gap-5 cursor-pointer select-none w-full xl:w-auto justify-center xl:justify-start" onClick={() => navigate('/')}>
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Satyamev Jayate" className="h-12 lg:h-20 object-contain drop-shadow-sm shrink-0" />
          <div className="w-px h-10 lg:h-16 bg-gray-300 hidden sm:block"></div>
          <img src={logo} alt="Logo" className="w-16 h-16 lg:w-28 lg:h-28 object-contain shrink-0" />
          <div className="text-center xl:text-left">
            <h1 className="text-2xl lg:text-[28px] font-black text-gray-900 tracking-tight leading-tight">
              ग्राम पंचायत <span className="text-[#012b07]">कलेड़ा मझेवटी</span>
            </h1>
            <p className="text-xs lg:text-[13px] text-gray-600 font-semibold mt-1">
              एक पारदर्शी, आधुनिक एवं नागरिक सुविधा केंद्रित डिजिटल पंचायत
            </p>
          </div>
        </div>


        {/* Right: Contacts & Buttons */}
        <div className="flex flex-col items-center xl:items-end gap-3 xl:gap-4 w-full xl:w-auto mt-2 xl:mt-0">
          
          {/* Top Row: Contact Info */}
          <div className="flex flex-wrap justify-center items-center gap-3 xl:gap-4 text-[13px] text-gray-700 font-medium">
            <div className="flex items-center gap-1.5 hover:text-[#012b07] cursor-pointer transition">
              <PhoneCall size={15} className="text-[#012b07]" />
              <span>+91 78074 72516</span>
            </div>
            <div className="hidden md:block w-px h-4 bg-gray-300"></div>
            <div className="flex items-center gap-1.5 hover:text-[#012b07] cursor-pointer transition">
              <Mail size={15} className="text-[#012b07]" />
              <span>gp.kaleramajhewti@gmail.com</span>
            </div>
            <div className="hidden lg:block w-px h-4 bg-gray-300"></div>
            <div className="hidden lg:flex items-center gap-1.5 hover:text-[#012b07] cursor-pointer transition">
              <MapPin size={15} className="text-[#012b07]" />
              <span>विकास खण्ड रामपुर बुशहर, जिला शिमला हिमाचल प्रदेश - 172001</span>
            </div>
          </div>


          {/* Bottom Row: Action Buttons */}
          <div className="flex items-center gap-3 mt-1 xl:mt-0">
            <button 
              onClick={() => navigate('/login')} 
              className="flex items-center gap-1.5 bg-[#012b07] hover:bg-[#011503] text-white font-medium px-4 py-2 rounded-md shadow-sm transition cursor-pointer text-sm"
            >
              <User size={16} />
              नागरिक लॉगिन
              <ChevronDown size={14} className="ml-1 opacity-70" />
            </button>
            <button 
              onClick={() => setLanguage(language === 'HI' ? 'EN' : 'HI')}
              className="flex items-center gap-1.5 border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium px-4 py-2 rounded-md transition cursor-pointer text-sm bg-white shadow-sm"
            >
              <Globe size={16} className="text-gray-500" />
              {language === 'HI' ? 'भाषा चुनें' : 'Language'}
            </button>
            
            {/* Digital India Logo */}
            <div className="hidden sm:block w-px h-8 bg-gray-200 mx-1"></div>
            <img src={digitalindia} alt="Digital India" className="h-10 lg:h-12 object-contain drop-shadow-sm" />
          </div>
          
        </div>
      </div>

      {/* Navigation Bar (Dark Green Background) */}
      <nav className="bg-[#012b07] text-white hidden lg:block border-t border-[#011503]">
        <div className="flex justify-start xl:justify-center whitespace-nowrap px-4 lg:px-8 text-[13px] font-medium tracking-wide overflow-x-auto scrollbar-none">
          {navItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavClick(item)}
              className={`flex items-center px-3 xl:px-4 py-3.5 transition duration-200 cursor-pointer border-b-[3px] ${
                activeNav === item.name 
                  ? 'bg-[#02420b] border-white text-white font-bold' 
                  : 'border-transparent hover:bg-[#02420b] text-gray-200 hover:text-white'
              }`}
            >
              {item.icon}
              {item.name}
            </button>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Toggle Button */}
      <div className="lg:hidden bg-[#012b07] text-white p-3 flex justify-between items-center border-t border-[#011503]">
        <span className="font-bold flex items-center gap-2">
          <Home size={18} /> मेन्यू (Menu)
        </span>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-1 bg-[#02420b] rounded-md">
          <ChevronDown size={20} className={`transform transition ${isMobileMenuOpen ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#012b07] text-white absolute w-full left-0 shadow-xl z-40 max-h-[70vh] overflow-y-auto">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavClick(item)}
                className={`flex items-center px-5 py-3.5 text-sm font-medium border-b border-[#02420b] transition ${
                  activeNav === item.name 
                    ? 'bg-[#02420b] text-white font-bold border-l-4 border-l-white' 
                    : 'text-gray-200 hover:bg-[#02420b] border-l-4 border-l-transparent'
                }`}
              >
                {item.icon}
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}

    </header>
  );
}