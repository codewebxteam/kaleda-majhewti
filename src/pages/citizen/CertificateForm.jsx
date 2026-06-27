import { FileText, Lightbulb, IndianRupee } from 'lucide-react';
// import React, { useState, useEffect } from 'react';
// import { useLocation, useNavigate } from 'react-router-dom';

// export default function CertificateForm() {
//   const location = useLocation();
//   const navigate = useNavigate();
  
//   const initialService = location.state?.defaultService || 'चरित्र प्रमाण पत्र';
//   const [certificateType, setCertificateType] = useState(initialService);

//   // कॉमन बेसिक फ़ील्ड्स जो हर फॉर्म में रहेंगी
//   const [baseForm, setBaseForm] = useState({
//     applicantName: '',
//     fatherHusbandName: '',
//     mobileNumber: '',
//     wardNumber: 'वार्ड नं. 1',
//     permanentAddress: '',
//     supportingDoc: null
//   });

//   // विशिष्ट प्रमाण पत्रों के लिए डायनामिक फ़ील्ड्स स्टेट
//   const [dynamicFields, setDynamicFields] = useState({
//     annualIncome: '',       // आय प्रमाण पत्र के लिए
//     incomeSource: 'कृषि', 
//     casteCategory: 'सामान्य', // जाति प्रमाण पत्र के लिए
//     subCaste: '',
//     birthDate: '',          // जन्म / मृत्यु के लिए
//     birthPlace: '',
//     deathDate: '',
//     deathReason: '',
//     educationLevel: 'स्नातक', // बेरोजगार प्रमाण पत्र के लिए
//     skills: '',
//     familyHeadName: '',     // परिवार रजिस्टर नकल के लिए
//     rationCardNumber: ''
//   });

//   const certificateOptions = [
//     "चरित्र प्रमाण पत्र", "हिमाचली प्रमाण पत्र", "आय प्रमाण पत्र",
//     "जाति प्रमाण पत्र", "परिवार रजिस्टर नकल", "जन्म प्रमाण पत्र",
//     "मृत्यु प्रमाण पत्र", "बेरोजगार प्रमाण पत्र", "अन्य प्रमाण पत्र"
//   ];

//   useEffect(() => {
//     if (location.state?.defaultService) {
//       setCertificateType(location.state.defaultService);
//     }
//     window.scrollTo(0, 0);
//   }, [location.state]);

//   const handleBaseChange = (e) => {
//     const { name, value } = e.target;
//     setBaseForm({ ...baseForm, [name]: value });
//   };

//   const handleDynamicChange = (e) => {
//     const { name, value } = e.target;
//     setDynamicFields({ ...dynamicFields, [name]: value });
//   };

//   const handleFileChange = (e) => {
//     setBaseForm({ ...baseForm, supportingDoc: e.target.files[0] });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // यहाँ आपका पूरा कंबाइंड डेटा कंसोल में प्रोसेस होगा
//     console.log("Submitting Comprehensive Application:", {
//       type: certificateType,
//       ...baseForm,
//       specificDetails: dynamicFields
//     });
//     navigate('/'); 
//   };

//   return (
//     <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto select-none animate-fadeIn">
      
//       {/* Back Link Button */}
//       <div className="mb-5">
//         <button 
//           onClick={() => navigate('/')}
//           className="text-xs font-bold text-[#012b07] hover:text-[#011503] flex items-center gap-1.5 bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer transition shadow-2xs"
//         >
//           ← मुख्य पृष्ठ पर लौटें
//         </button>
//       </div>

//       {/* Main Grid Wrapper */}
//       <div className="bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden grid grid-cols-1 lg:grid-cols-4">
        
//         {/* Left Drawer Navigation */}
//         <div className="bg-[#012b07] p-6 border-r border-[#011503] lg:col-span-1">
//           <span className="text-[9px] font-black tracking-wider text-amber-400 uppercase bg-amber-400/10 px-2 py-0.5 rounded-xs">डिजिटल काउंटर</span>
//           <h3 className="text-md font-black mt-2 text-white">प्रमाण पत्र सूची</h3>
          
//           <div className="mt-5 space-y-1.5">
//             {certificateOptions.map((option) => (
//               <button
//                 key={option}
//                 type="button"
//                 onClick={() => setCertificateType(option)}
//                 className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs transition duration-150 cursor-pointer ${
//                   certificateType === option
//                     ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md scale-[1.01]'
//                     : 'bg-white/5 hover:bg-white/10 text-gray-300'
//                 }`}
//               >
//                 📄 {option}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Right Side Input Form Area */}
//         <div className="lg:col-span-3 p-6 md:p-8">
//           <div className="border-b border-gray-100 pb-3 mb-5">
//             <h2 className="text-xl font-black text-[#012b07] tracking-tight">
//               {certificateType} <span className="text-amber-600 font-bold text-xs ml-2">| विशेष डिजिटल फॉर्म</span>
//             </h2>
//             <p className="text-[11px] text-gray-400 font-semibold mt-1">इस प्रमाण पत्र के लिए आवश्यक विशिष्ट फ़ील्ड्स नीचे सक्रिय हो गई हैं।</p>
//           </div>

//           <form onSubmit={handleSubmit} className="space-y-5">
            
//             {/* Section 1: कॉमन प्राथमिक जानकारी */}
//             <div className="bg-slate-50/50 p-4 rounded-xl border border-gray-100 space-y-4">
//               <h4 className="text-xs font-black text-[#012b07] uppercase tracking-wider">1. प्राथमिक आवेदक विवरण</h4>
//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div className="space-y-1">
//                   <label className="text-[11px] font-bold text-gray-600">आवेदक का पूरा नाम *</label>
//                   <input type="text" name="applicantName" required placeholder="जैसा सरकारी दस्तावेजों में दर्ज है" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition" value={baseForm.applicantName} onChange={handleBaseChange} />
//                 </div>
//                 <div className="space-y-1">
//                   <label className="text-[11px] font-bold text-gray-600">पिता / पति का नाम *</label>
//                   <input type="text" name="fatherHusbandName" required placeholder="पिता या पति का पूरा नाम" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition" value={baseForm.fatherHusbandName} onChange={handleBaseChange} />
//                 </div>
//                 <div className="space-y-1">
//                   <label className="text-[11px] font-bold text-gray-600">मोबाइल नंबर *</label>
//                   <input type="tel" name="mobileNumber" required maxLength="10" placeholder="98765-XXXXX" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition" value={baseForm.mobileNumber} onChange={handleBaseChange} />
//                 </div>
//                 <div className="space-y-1">
//                   <label className="text-[11px] font-bold text-gray-600">वार्ड नंबर *</label>
//                   <select name="wardNumber" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition cursor-pointer" value={baseForm.wardNumber} onChange={handleBaseChange}>
//                     <option>वार्ड नं. 1</option>
//                     <option>वार्ड नं. 2</option>
//                     <option>वार्ड नं. 3</option>
//                     <option>वार्ड नं. 4</option>
//                     <option>वार्ड नं. 5</option>
//                   </select>
//                 </div>
//               </div>
//             </div>

//             {/* Section 2: डायनामिक रिक्वायरमेंट्स (Condition Based Logic) */}
//             <div className="bg-amber-50/20 p-4 rounded-xl border border-amber-100/50 space-y-4">
//               <h4 className="text-xs font-black text-amber-700 uppercase tracking-wider">2. प्रमाण पत्र हेतु विशिष्ट आवश्यकताएं</h4>
              
//               {/* 2.1 आय प्रमाण पत्र फ़ील्ड्स */}
//               {certificateType === "आय प्रमाण पत्र" && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">कुल वार्षिक पारिवारिक आय (₹) *</label>
//                     <input type="number" name="annualIncome" required placeholder="उदाहरण: 80000" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.annualIncome} onChange={handleDynamicChange} />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">आय का मुख्य स्रोत *</label>
//                     <select name="incomeSource" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.incomeSource} onChange={handleDynamicChange}>
//                       <option>कृषि (Agriculture)</option>
//                       <option>मजदूरी (Labor)</option>
//                       <option>व्यवसाय / दुकान (Business)</option>
//                       <option>सरकारी/निजी नौकरी (Salary)</option>
//                     </select>
//                   </div>
//                 </div>
//               )}

//               {/* 2.2 जाति प्रमाण पत्र फ़ील्ड्स */}
//               {certificateType === "जाति प्रमाण पत्र" && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">जाति वर्ग (Category) *</label>
//                     <select name="casteCategory" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.casteCategory} onChange={handleDynamicChange}>
//                       <option>सामान्य (General)</option>
//                       <option>अन्य पिछड़ा वर्ग (OBC)</option>
//                       <option>अनुसूचित जाति (SC)</option>
//                       <option>अनुसूचित जनजाति (ST)</option>
//                     </select>
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">उप-जाति का नाम *</label>
//                     <input type="text" name="subCaste" required placeholder="उदाहरण: राजपूत, शर्मा, आदि" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.subCaste} onChange={handleDynamicChange} />
//                   </div>
//                 </div>
//               )}

//               {/* 2.3 जन्म प्रमाण पत्र फ़ील्ड्स */}
//               {certificateType === "जन्म प्रमाण पत्र" && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">जन्म तिथि (Date of Birth) *</label>
//                     <input type="date" name="birthDate" required className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.birthDate} onChange={handleDynamicChange} />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">जन्म का स्थान *</label>
//                     <input type="text" name="birthPlace" required placeholder="अस्पताल या गांव का नाम लिखें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.birthPlace} onChange={handleDynamicChange} />
//                   </div>
//                 </div>
//               )}

//               {/* 2.4 मृत्यु प्रमाण पत्र फ़ील्ड्स */}
//               {certificateType === "मृत्यु प्रमाण पत्र" && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">मृत्यु की तिथि *</label>
//                     <input type="date" name="deathDate" required className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.deathDate} onChange={handleDynamicChange} />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">मृत्यु का कारण / स्थान *</label>
//                     <input type="text" name="deathReason" required placeholder="कारण या अस्पताल/स्थान का विवरण" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.deathReason} onChange={handleDynamicChange} />
//                   </div>
//                 </div>
//               )}

//               {/* 2.5 परिवार रजिस्टर नकल फ़ील्ड्स */}
//               {certificateType === "परिवार रजिस्टर नकल" && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">परिवार के मुख्य मुखिया का नाम *</label>
//                     <input type="text" name="familyHeadName" required placeholder="मुखिया का नाम दर्ज करें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.familyHeadName} onChange={handleDynamicChange} />
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">राशन कार्ड संख्या *</label>
//                     <input type="text" name="rationCardNumber" required placeholder="राशन कार्ड नंबर दर्ज करें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.rationCardNumber} onChange={handleDynamicChange} />
//                   </div>
//                 </div>
//               )}

//               {/* 2.6 बेरोजगार प्रमाण पत्र फ़ील्ड्स */}
//               {certificateType === "बेरोजगार प्रमाण पत्र" && (
//                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">उच्चतम शैक्षणिक योग्यता *</label>
//                     <select name="educationLevel" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.educationLevel} onChange={handleDynamicChange}>
//                       <option>मैट्रिक (10th)</option>
//                       <option>इंटरमीडिएट (12th)</option>
//                       <option>स्नातक (Graduate)</option>
//                       <option>परास्नातक (Post Graduate)</option>
//                       <option>अन्य तकनीकी डिप्लोमा / आईटीआई</option>
//                     </select>
//                   </div>
//                   <div className="space-y-1">
//                     <label className="text-[11px] font-bold text-gray-600">कोई विशेष हुनर / स्किल (यदि हो)</label>
//                     <input type="text" name="skills" placeholder="उदाहरण: कंप्यूटर टाइपिंग, ड्राइविंग, इलेक्ट्रिशियन" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.skills} onChange={handleDynamicChange} />
//                   </div>
//                 </div>
//               )}

//               {/* 2.7 चरित्र, हिमाचली, एवं अन्य प्रमाण पत्र डिफ़ॉल्ट इन्फो */}
//               {(certificateType === "चरित्र प्रमाण पत्र" || certificateType === "हिमाचली प्रमाण पत्र" || certificateType === "अन्य प्रमाण पत्र") && (
//                 <div className="p-1 animate-fadeIn">
//                   <p className="text-xs text-slate-500 font-semibold leading-relaxed">
//                     💡 इस प्रमाण पत्र के सत्यापन के लिए स्थानीय पटवारी जांच रिपोर्ट या पंचायत प्रधान की संस्तुति अनिवार्य दस्तावेज अनुभाग में अटैच करना आवश्यक है।
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* Section 3: स्थायी पता */}
//             <div className="space-y-1">
//               <label className="text-[11px] font-bold text-gray-600">स्थायी निवास पता (पूर्ण विवरण) *</label>
//               <textarea name="permanentAddress" required rows="2" placeholder="मकान नंबर, वार्ड, गांव का नाम, डाकघर और जिला..." className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] focus:bg-white transition resize-none" value={baseForm.permanentAddress} onChange={handleBaseChange} />
//             </div>

//             {/* Section 4: डॉक्यूमेंट अपलोड */}
//             <div className="space-y-1">
//               <label className="text-[11px] font-bold text-gray-600">संबंधित आवश्यक दस्तावेज (राशन कार्ड, पहचान पत्र, या प्रधान घोषणा पत्र) *</label>
//               <div className="border border-dashed border-gray-300 hover:border-[#02420b] rounded-lg p-3 text-center bg-slate-50/50 relative cursor-pointer group transition">
//                 <input type="file" required onChange={handleFileChange} className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
//                 <p className="text-xs font-bold text-gray-700">
//                   {baseForm.supportingDoc ? <><FileText size={18} className="inline-block mr-1" /> ${baseForm.supportingDoc.name}</> : "📤 फाइल अपलोड करें (PDF, JPG, PNG - Max 2MB)"}
//                 </p>
//               </div>
//             </div>

//             {/* Submit */}
//             <button type="submit" className="w-full bg-[#012b07] hover:bg-[#011503] text-white font-black text-xs py-3.5 rounded-lg shadow-md transition active:scale-99 cursor-pointer tracking-wider uppercase">
//               ✓ डिजिटल आवेदन जमा करें
//             </button>
//           </form>
//         </div>

//       </div>
//     </section>
//   );
// }
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function CertificateForm() {
  const location = useLocation();
  const navigate = useNavigate();
  
  const initialService = location.state?.defaultService || 'चरित्र प्रमाण पत्र';
  const [certificateType, setCertificateType] = useState(initialService);

  // 1. प्राथमिक/कॉमन फ़ील्ड्स की स्टेट
  const [baseForm, setBaseForm] = useState({
    applicantName: '',
    fatherHusbandName: '',
    mobileNumber: '',
    wardNumber: 'वार्ड नं. 1',
    permanentAddress: '',
    supportingDoc: null
  });

  // 2. विशिष्ट प्रमाण पत्रों के अनुसार सरकारी नियमों वाली डायनामिक फ़ील्ड्स
  const [dynamicFields, setDynamicFields] = useState({
    annualIncome: '',       // आय प्रमाण पत्र
    incomeSource: 'कृषि', 
    casteCategory: 'सामान्य', // जाति प्रमाण पत्र
    subCaste: '',
    birthDate: '',          // जन्म प्रमाण पत्र
    birthPlace: '',
    deathDate: '',          // मृत्यु प्रमाण पत्र
    deathReason: '',
    educationLevel: 'स्नातक', // बेरोजगार प्रमाण पत्र
    skills: '',
    familyHeadName: '',     // परिवार रजिस्टर नकल
    rationCardNumber: ''
  });

  const certificateOptions = [
    "चरित्र प्रमाण पत्र", "हिमाचली प्रमाण पत्र", "आय प्रमाण पत्र",
    "जाति प्रमाण पत्र", "परिवार रजिस्टर नकल", "जन्म प्रमाण पत्र",
    "मृत्यु प्रमाण पत्र", "बेरोजगार प्रमाण पत्र", "अन्य प्रमाण पत्र"
  ];

  useEffect(() => {
    if (location.state?.defaultService) {
      setCertificateType(location.state.defaultService);
    }
    window.scrollTo(0, 0);
  }, [location.state]);

  // बेस इनपुट चेंज हैंडलर
  const handleBaseChange = (e) => {
    const { name, value } = e.target;
    setBaseForm(prev => ({ ...prev, [name]: value }));
  };

  // डायनामिक इनपुट चेंज हैंडलर
  const handleDynamicChange = (e) => {
    const { name, value } = e.target;
    setDynamicFields(prev => ({ ...prev, [name]: value }));
  };

  // फाइल इनपुट चेंज हैंडलर
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setBaseForm(prev => ({ ...prev, supportingDoc: e.target.files[0] }));
    }
  };

  // फुली फंक्शनल सबमिट हैंडलर (बिना किसी अलर्ट रुकावट के)
  const handleSubmit = (e) => {
    e.preventDefault();

    // प्रमाण पत्र के प्रकार के अनुसार केवल प्रासंगिक डेटा को ही फ़िल्टर करना
    let finalSpecificDetails = {};
    if (certificateType === "आय प्रमाण पत्र") {
      finalSpecificDetails = { annualIncome: dynamicFields.annualIncome, incomeSource: dynamicFields.incomeSource };
    } else if (certificateType === "जाति प्रमाण पत्र") {
      finalSpecificDetails = { casteCategory: dynamicFields.casteCategory, subCaste: dynamicFields.subCaste };
    } else if (certificateType === "जन्म प्रमाण पत्र") {
      finalSpecificDetails = { birthDate: dynamicFields.birthDate, birthPlace: dynamicFields.birthPlace };
    } else if (certificateType === "मृत्यु प्रमाण पत्र") {
      finalSpecificDetails = { deathDate: dynamicFields.deathDate, deathReason: dynamicFields.deathReason };
    } else if (certificateType === "परिवार रजिस्टर नकल") {
      finalSpecificDetails = { familyHeadName: dynamicFields.familyHeadName, rationCardNumber: dynamicFields.rationCardNumber };
    } else if (certificateType === "बेरोजगार प्रमाण पत्र") {
      finalSpecificDetails = { educationLevel: dynamicFields.educationLevel, skills: dynamicFields.skills };
    }

    const payload = {
      applicationId: `REG-${Date.now()}`,
      certificateType,
      ...baseForm,
      supportingDocName: baseForm.supportingDoc ? baseForm.supportingDoc.name : 'No Document Attached',
      specificDetails: finalSpecificDetails
    };

    // डेटा को सुरक्षित रूप से कंसोल या डेटाबेस API में भेजें
    console.log("Form Submitted Successfully. Application Payload:", payload);
    
    // सबमिशन के बाद सीधे और स्मूथली होमपेज पर नेविगेट करें
    navigate('/'); 
  };

  return (
    <section className="px-4 md:px-12 py-8 w-full max-w-6xl mx-auto select-none animate-fadeIn">
      
      {/* Minimal Luxury Back Link */}
      <div className="mb-5">
        <button 
          onClick={() => navigate('/')}
          className="text-xs font-bold text-[#012b07] hover:text-[#011503] flex items-center gap-1.5 bg-emerald-50/80 px-4 py-2 rounded-lg cursor-pointer transition shadow-2xs"
        >
          ← मुख्य पृष्ठ पर लौटें
        </button>
      </div>

      {/* Main Container Grid */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden grid grid-cols-1 lg:grid-cols-4">
        
        {/* Left Side Navigation Drawer */}
        <div className="bg-[#012b07] p-6 border-r border-[#011503] lg:col-span-1">
          <span className="text-[9px] font-black tracking-wider text-amber-400 uppercase bg-amber-400/10 px-2 py-0.5 rounded-xs">डिजिटल काउंटर</span>
          <h3 className="text-md font-black mt-2 text-white">प्रमाण पत्र सूची</h3>
          
          <div className="mt-5 space-y-1.5">
            {certificateOptions.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setCertificateType(option)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl font-bold text-xs transition duration-150 cursor-pointer ${
                  certificateType === option
                    ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-md scale-[1.01]'
                    : 'bg-white/5 hover:bg-white/10 text-gray-300'
                }`}
              ><FileText size={18} className="inline-block mr-1" /> {option}
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Main Functional Form Grid */}
        <div className="lg:col-span-3 p-6 md:p-8">
          <div className="border-b border-gray-100 pb-3 mb-5">
            <h2 className="text-xl font-black text-[#012b07] tracking-tight">
              {certificateType} <span className="text-amber-600 font-bold text-xs ml-2">| ऑनलाइन पंजीकरण फॉर्म</span>
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* 1. कॉमन प्राथमिक आवेदक विवरण */}
            <div className="bg-slate-50/50 p-4 rounded-xl border border-gray-100/70 space-y-4">
              <h4 className="text-xs font-black text-[#012b07] uppercase tracking-wider">1. प्राथमिक आवेदक विवरण</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">आवेदक का पूरा नाम *</label>
                  <input type="text" name="applicantName" required placeholder="पूरा नाम दर्ज करें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition" value={baseForm.applicantName} onChange={handleBaseChange} />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">पिता / पति का नाम *</label>
                  <input type="text" name="fatherHusbandName" required placeholder="पिता/पति का नाम" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition" value={baseForm.fatherHusbandName} onChange={handleBaseChange} />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">मोबाइल नंबर *</label>
                  <input type="tel" name="mobileNumber" required maxLength="10" placeholder="98765-XXXXX" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition" value={baseForm.mobileNumber} onChange={handleBaseChange} />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-gray-600">वार्ड नंबर *</label>
                  <select name="wardNumber" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] transition cursor-pointer" value={baseForm.wardNumber} onChange={handleBaseChange}>
                    <option>वार्ड नं. 1</option>
                    <option>वार्ड नं. 2</option>
                    <option>वार्ड नं. 3</option>
                    <option>वार्ड नं. 4</option>
                    <option>वार्ड नं. 5</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 2. डायनामिक इनपुट रेंडरिंग */}
            <div className="bg-amber-50/20 p-4 rounded-xl border border-amber-100/50 space-y-4">
              <h4 className="text-xs font-black text-amber-700 uppercase tracking-wider">2. प्रमाण पत्र विशिष्ट विवरण</h4>

              {certificateType === "आय प्रमाण पत्र" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">कुल वार्षिक पारिवारिक आय (₹) *</label>
                    <input type="number" name="annualIncome" required placeholder="वार्षिक आय अंकों में दर्ज करें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.annualIncome} onChange={handleDynamicChange} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">आय का मुख्य स्रोत *</label>
                    <select name="incomeSource" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] cursor-pointer" value={dynamicFields.incomeSource} onChange={handleDynamicChange}>
                      <option>कृषि (Agriculture)</option>
                      <option>मजदूरी (Labor)</option>
                      <option>व्यवसाय / दुकान (Business)</option>
                      <option>सरकारी/निजी नौकरी (Salary)</option>
                    </select>
                  </div>
                </div>
              )}

              {certificateType === "जाति प्रमाण पत्र" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">जाति वर्ग (Category) *</label>
                    <select name="casteCategory" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] cursor-pointer" value={dynamicFields.casteCategory} onChange={handleDynamicChange}>
                      <option>सामान्य (General)</option>
                      <option>अन्य पिछड़ा वर्ग (OBC)</option>
                      <option>अनुसूचित जाति (SC)</option>
                      <option>अनुसूचित जनजाति (ST)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">उप-जाति का नाम *</label>
                    <input type="text" name="subCaste" required placeholder="अपनी उप-जाति लिखें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.subCaste} onChange={handleDynamicChange} />
                  </div>
                </div>
              )}

              {certificateType === "जन्म प्रमाण पत्र" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">जन्म तिथि *</label>
                    <input type="date" name="birthDate" required className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] cursor-pointer" value={dynamicFields.birthDate} onChange={handleDynamicChange} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">जन्म स्थान *</label>
                    <input type="text" name="birthPlace" required placeholder="अस्पताल या गांव का नाम" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.birthPlace} onChange={handleDynamicChange} />
                  </div>
                </div>
              )}

              {certificateType === "मृत्यु प्रमाण पत्र" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">मृत्यु की तिथि *</label>
                    <input type="date" name="deathDate" required className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] cursor-pointer" value={dynamicFields.deathDate} onChange={handleDynamicChange} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">मृत्यु का कारण / स्थान *</label>
                    <input type="text" name="deathReason" required placeholder="विवरण दर्ज करें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.deathReason} onChange={handleDynamicChange} />
                  </div>
                </div>
              )}

              {certificateType === "परिवार रजिस्टर नकल" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">परिवार के मुख्य मुखिया का नाम *</label>
                    <input type="text" name="familyHeadName" required placeholder="मुखिया का नाम" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.familyHeadName} onChange={handleDynamicChange} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">राशन कार्ड संख्या *</label>
                    <input type="text" name="rationCardNumber" required placeholder="राशन कार्ड नंबर दर्ज करें" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.rationCardNumber} onChange={handleDynamicChange} />
                  </div>
                </div>
              )}

              {certificateType === "बेरोजगार प्रमाण पत्र" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">उच्चतम शैक्षणिक योग्यता *</label>
                    <select name="educationLevel" className="w-full text-xs font-bold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] cursor-pointer" value={dynamicFields.educationLevel} onChange={handleDynamicChange}>
                      <option>मैट्रिक (10th)</option>
                      <option>इंटरमीडिएट (12th)</option>
                      <option>स्नातक (Graduate)</option>
                      <option>परास्नातक (Post Graduate)</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-gray-600">तकनीकी हुनर / स्किल्स</label>
                    <input type="text" name="skills" placeholder="जैसे- कंप्यूटर, टाइपिंग, आईटीआई डिप्लोमा आदि" className="w-full text-xs font-semibold px-4 py-2.5 bg-white border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07]" value={dynamicFields.skills} onChange={handleDynamicChange} />
                  </div>
                </div>
              )}

              {(certificateType === "चरित्र प्रमाण पत्र" || certificateType === "हिमाचली प्रमाण पत्र" || certificateType === "अन्य प्रमाण पत्र") && (
                <div className="p-1 animate-fadeIn">
                  <p className="text-xs text-slate-500 font-semibold leading-relaxed"><Lightbulb size={18} className="inline-block mr-1" /> इस विशिष्ट प्रमाण पत्र के ऑनलाइन सत्यापन के लिए आपके संबंधित ग्राम पटवारी की रिपोर्ट अथवा प्रधान घोषणा पत्र को नीचे 'संबंधित दस्तावेज' अनुभाग में अपलोड करना अनिवार्य है।
                  </p>
                </div>
              )}
            </div>

            {/* 3. स्थायी निवास पता */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600">स्थायी निवास पता *</label>
              <textarea name="permanentAddress" required rows="2" placeholder="मकान नंबर, वार्ड, गांव का नाम, डाकघर और जिला..." className="w-full text-xs font-semibold px-4 py-2.5 bg-slate-50 border border-gray-200 rounded-lg focus:outline-hidden focus:border-[#012b07] focus:bg-white transition resize-none" value={baseForm.permanentAddress} onChange={handleBaseChange} />
            </div>

            {/* 4. लक्ज़री फाइल अपलोडर */}
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-gray-600">संबंधित आवश्यक दस्तावेज (पहचान पत्र / राशन कार्ड) *</label>
              <div className="border border-dashed border-gray-300 hover:border-[#02420b] rounded-lg p-3.5 text-center bg-slate-50/50 relative cursor-pointer group transition">
                <input type="file" required onChange={handleFileChange} className="absolute inset-0 opacity-0 w-full h-full cursor-pointer" />
                <p className="text-xs font-bold text-gray-700">
                  {baseForm.supportingDoc ? <><FileText size={18} className="inline-block mr-1" /> ${baseForm.supportingDoc.name}</> : "📤 फाइल अपलोड करें (PDF, JPG, PNG - Max 2MB)"}
                </p>
              </div>
            </div>

            {/* सबमिट बटन */}
            <button type="submit" className="w-full bg-[#012b07] hover:bg-[#011503] text-white font-black text-xs py-3.5 rounded-lg shadow-md transition active:scale-99 cursor-pointer tracking-wider uppercase">
              ✓ डिजिटल आवेदन जमा करें
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}