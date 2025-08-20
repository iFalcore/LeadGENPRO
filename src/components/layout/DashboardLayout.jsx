import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Topbar from './Topbar.jsx'
export default function DashboardLayout() {
  return (
    <div className="min-h-screen flex bg-blue-gray-50 dark:bg-blue-gray-900">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6"><Outlet /></main>
      </div>
    </div>
  )
}
