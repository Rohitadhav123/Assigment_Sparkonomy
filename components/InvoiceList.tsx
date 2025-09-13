"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Search, Filter, MoreHorizontal, Eye, Edit, Trash2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { formatCurrency, formatDate } from "@/lib/utils"

interface Invoice {
  id: string
  client: string
  amount: number
  status: "paid" | "pending" | "overdue" | "draft"
  dueDate: Date
  createdDate: Date
}

const invoices: Invoice[] = [
  {
    id: "INV-001",
    client: "Acme Corp",
    amount: 2500.00,
    status: "paid",
    dueDate: new Date("2024-01-15"),
    createdDate: new Date("2024-01-01"),
  },
  {
    id: "INV-002",
    client: "Tech Solutions Inc",
    amount: 1800.50,
    status: "pending",
    dueDate: new Date("2024-01-20"),
    createdDate: new Date("2024-01-05"),
  },
  {
    id: "INV-003",
    client: "Digital Agency Ltd",
    amount: 3200.00,
    status: "overdue",
    dueDate: new Date("2024-01-10"),
    createdDate: new Date("2023-12-28"),
  },
  {
    id: "INV-004",
    client: "StartUp Co",
    amount: 950.75,
    status: "draft",
    dueDate: new Date("2024-01-25"),
    createdDate: new Date("2024-01-08"),
  },
  {
    id: "INV-005",
    client: "Enterprise LLC",
    amount: 4500.00,
    status: "paid",
    dueDate: new Date("2024-01-18"),
    createdDate: new Date("2024-01-03"),
  },
]

function getStatusVariant(status: string) {
  switch (status) {
    case "paid":
      return "success"
    case "pending":
      return "warning"
    case "overdue":
      return "destructive"
    case "draft":
      return "secondary"
    default:
      return "default"
  }
}

export default function InvoiceList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredInvoices = invoices.filter((invoice) => {
    const matchesSearch = invoice.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         invoice.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === "all" || invoice.status === statusFilter
    return matchesSearch && matchesStatus
  })

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <Card className="glass-card-strong">
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <CardTitle className="text-xl font-semibold">Recent Invoices</CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search invoices..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-32">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-3 px-4 font-medium text-slate-600">Invoice ID</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-600">Client</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-600">Amount</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-600">Status</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-600">Due Date</th>
                  <th className="text-left py-3 px-4 font-medium text-slate-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredInvoices.map((invoice, index) => (
                  <motion.tr
                    key={invoice.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                  >
                    <td className="py-4 px-4 font-medium text-slate-900">{invoice.id}</td>
                    <td className="py-4 px-4 text-slate-700">{invoice.client}</td>
                    <td className="py-4 px-4 font-semibold text-slate-900">
                      {formatCurrency(invoice.amount)}
                    </td>
                    <td className="py-4 px-4">
                      <Badge variant={getStatusVariant(invoice.status) as any}>
                        {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                      </Badge>
                    </td>
                    <td className="py-4 px-4 text-slate-700">
                      {formatDate(invoice.dueDate)}
                    </td>
                    <td className="py-4 px-4">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredInvoices.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No invoices found matching your criteria.
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  )
}
