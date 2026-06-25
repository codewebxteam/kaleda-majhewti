import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import QuickLinks from '../components/QuickLinks';
import CertificateForm from '../components/CertificateForm';
import PanchayatProfile from '../components/PanchayatProfile';
import DevelopmentWorks from '../components/DevelopmentWorks';
import OnlineTenders from '../components/OnlineTenders';
import FinanceTransparency from '../components/FinanceTransparency';
import Complaints from '../components/Complaints';
import DigitalRecords from '../components/DigitalRecords';
import YouthCommunity from '../components/YouthCommunity';
import PanchayatMeetings from '../components/PanchayatMeetings';
import NoticeBoard from '../components/NoticeBoard';
import LoginSignup from '../components/LoginSignup';
import AdminDashboard from '../components/Admin/AdminDashboard';
import AdminLogin from '../components/Admin/AdminLogin';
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