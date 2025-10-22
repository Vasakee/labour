"use client"

import { useState } from "react"
import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { DashboardOverview } from "@/components/admin/dashboard-overview"
import { UsersManagement } from "@/components/admin/users-management"
import { JobsManagement } from "@/components/admin/jobs-management"
import { PaymentsManagement } from "@/components/admin/payments-management"
import { ReportsSection } from "@/components/admin/reports-section"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="flex">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 sm:p-8">
          {activeTab === "overview" && <DashboardOverview />}
          {activeTab === "users" && <UsersManagement />}
          {activeTab === "jobs" && <JobsManagement />}
          {activeTab === "payments" && <PaymentsManagement />}
          {activeTab === "reports" && <ReportsSection />}
        </main>
      </div>
    </div>
  )
}
