import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from '@/components/layout/DashboardLayout.jsx'
import ProtectedRoute from '@/components/ProtectedRoute.jsx'
import SignIn from '@/pages/auth/SignIn.jsx'
import SignUp from '@/pages/auth/SignUp.jsx'
import Home from '@/pages/dashboard/Home.jsx'
import CompaniesSearchPage from '@/pages/companies/CompaniesSearchPage.jsx'
import Settings from '@/pages/settings/Settings.jsx'
import Activity from '@/pages/activity/Activity.jsx'
import LegacyApp from '@/pages/legacy/LegacyApp.jsx'
const NotFound = () => <div className="p-8 text-blue-gray-700">Not found</div>
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/auth/sign-in" element={<SignIn />} />
      <Route path="/auth/sign-up" element={<SignUp />} />
      <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
        <Route path="/dashboard" element={<Home />} />
        <Route path="/companies" element={<CompaniesSearchPage />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/leadgen" element={<LegacyApp />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
