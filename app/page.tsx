"use client"

import { motion } from "framer-motion"
import Header from "@/components/Header"
import StatsCards from "@/components/StatsCards"
import InvoiceCreation from "@/components/InvoiceCreation"
import RevenueChart from "@/components/RevenueChart"
import InvoiceList from "@/components/InvoiceList"
import Footer from "@/components/Footer"

export default function Dashboard() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-white drop-shadow-lg mb-2" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.5)'}}>
            Welcome back, Rohit! 👋
          </h1>
          <p className="text-slate-700 font-medium">
            Here's what's happening with your business today.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <StatsCards />

        {/* Invoice Creation */}
        <InvoiceCreation />

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <RevenueChart />
          
          {/* Quick Actions Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="lg:col-span-1"
          >
            <div className="gradient-indigo rounded-lg p-6 text-white h-full glass-card relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-600/20"></div>
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full bg-white/20 hover:bg-white/30 rounded-lg p-3 text-left transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <div className="font-medium">Send Reminder</div>
                    <div className="text-sm opacity-90">Send payment reminders to clients</div>
                  </button>
                  <button className="w-full bg-white/20 hover:bg-white/30 rounded-lg p-3 text-left transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <div className="font-medium">Generate Report</div>
                    <div className="text-sm opacity-90">Create monthly revenue report</div>
                  </button>
                  <button className="w-full bg-white/20 hover:bg-white/30 rounded-lg p-3 text-left transition-all duration-300 hover:scale-105 hover:shadow-lg">
                    <div className="font-medium">Export Data</div>
                    <div className="text-sm opacity-90">Download invoice data as CSV</div>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Invoice List */}
        <InvoiceList />
      </main>

      <Footer />
    </div>
  )
}
