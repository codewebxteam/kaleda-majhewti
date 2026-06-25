import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import QuickLinks from '../components/home/QuickLinks';
import CertificateForm from '../pages/citizen/CertificateForm';
import PanchayatProfile from '../pages/public/PanchayatProfile';
import DevelopmentWorks from '../pages/public/DevelopmentWorks';
import OnlineTenders from '../pages/public/OnlineTenders';
import FinanceTransparency from '../pages/public/FinanceTransparency';
import Complaints from '../pages/citizen/Complaints';
import DigitalRecords from '../pages/public/DigitalRecords';
import YouthCommunity from '../pages/public/YouthCommunity';
import PanchayatMeetings from '../pages/public/PanchayatMeetings';
import NoticeBoard from '../components/home/NoticeBoard';
import LoginSignup from '../pages/citizen/LoginSignup';
import AdminDashboard from '../pages/Admin/AdminDashboard';
import AdminLogin from '../pages/Admin/AdminLogin';
function HomeLayout() {
  return (
    <>
      <Hero />
      <Stats />
      <NoticeBoard />
      <QuickLinks />
    </>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomeLayout />} />
      <Route path="/panchayat" element={<PanchayatProfile />} />
      <Route path="/apply" element={<CertificateForm />} />
      <Route path="/development" element={<DevelopmentWorks />} />
      <Route path="/tenders" element={<OnlineTenders />} />
      <Route path="/finance" element={<FinanceTransparency />} />
      <Route path="/complaints" element={<Complaints />} />
      <Route path="/records" element={<DigitalRecords />} />
<Route path="/community" element={<YouthCommunity />} />
<Route path="/meetings" element={<PanchayatMeetings />} />
<Route path="/login" element={<LoginSignup />} />
<Route path="/admin" element={<AdminDashboard />} />
<Route path="/admin-login" element={<AdminLogin />} />
    </Routes>
  );
}