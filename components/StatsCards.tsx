"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, DollarSign, FileText, Users, Clock } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string
  change: string
  changeType: "increase" | "decrease"
  icon: React.ReactNode
  gradient: string
  delay: number
}

function StatCard({ title, value, change, changeType, icon, gradient, delay }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
    >
      <Card className="relative overflow-hidden hover:shadow-lg transition-shadow duration-300 glass-card-strong">
        <div className={`absolute inset-0 ${gradient} opacity-5`} />
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-slate-600">{title}</CardTitle>
          <div className={`p-2 rounded-lg ${gradient} bg-opacity-10`}>
            {icon}
          </div>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-slate-800">{value}</div>
          <div className="flex items-center mt-2">
            {changeType === "increase" ? (
              <TrendingUp className="h-4 w-4 text-emerald-500 mr-1" />
            ) : (
              <TrendingDown className="h-4 w-4 text-rose-500 mr-1" />
            )}
            <span className={`text-sm ${changeType === "increase" ? "text-emerald-600" : "text-rose-600"}`}>
              {change}
            </span>
            <span className="text-sm text-slate-500 ml-1">from last month</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

export default function StatsCards() {
  const stats = [
    {
      title: "Total Revenue",
      value: formatCurrency(45231.89),
      change: "+20.1%",
      changeType: "increase" as const,
      icon: <DollarSign className="h-5 w-5 text-emerald-600" />,
      gradient: "gradient-green",
      delay: 0.1,
    },
    {
      title: "Total Invoices",
      value: "2,350",
      change: "+15.3%",
      changeType: "increase" as const,
      icon: <FileText className="h-5 w-5 text-blue-600" />,
      gradient: "gradient-blue",
      delay: 0.2,
    },
    {
      title: "Active Clients",
      value: "573",
      change: "+8.2%",
      changeType: "increase" as const,
      icon: <Users className="h-5 w-5 text-purple-600" />,
      gradient: "gradient-purple",
      delay: 0.3,
    },
    {
      title: "Pending Payments",
      value: formatCurrency(12450.50),
      change: "-2.4%",
      changeType: "decrease" as const,
      icon: <Clock className="h-5 w-5 text-orange-600" />,
      gradient: "gradient-orange",
      delay: 0.4,
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <StatCard key={index} {...stat} />
      ))}
    </div>
  )
}
