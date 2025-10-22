"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Search } from "lucide-react"

const mockPayments = [
  {
    id: 1,
    user: "John Doe",
    amount: "₦5,000",
    type: "Registration",
    status: "Completed",
    date: "2025-01-15",
  },
  {
    id: 2,
    user: "Jane Smith",
    amount: "₦25,000",
    type: "Subscription",
    status: "Completed",
    date: "2025-01-14",
  },
  {
    id: 3,
    user: "Mike Johnson",
    amount: "₦10,000",
    type: "Registration",
    status: "Pending",
    date: "2025-01-13",
  },
  {
    id: 4,
    user: "Sarah Williams",
    amount: "₦50,000",
    type: "Subscription",
    status: "Completed",
    date: "2025-01-12",
  },
]

export function PaymentsManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredPayments = mockPayments.filter(
    (payment) => payment.user.toLowerCase().includes(searchTerm.toLowerCase()) || payment.amount.includes(searchTerm),
  )

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-8">Payments Management</h2>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-2">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search payments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent text-foreground outline-none"
          />
        </div>
      </Card>

      {/* Payments Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">User</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Amount</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="border-b border-border hover:bg-muted/50 transition">
                  <td className="px-6 py-4 text-foreground font-medium">{payment.user}</td>
                  <td className="px-6 py-4 text-foreground font-semibold">{payment.amount}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{payment.type}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        payment.status === "Completed"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400"
                          : "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400"
                      }`}
                    >
                      {payment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{payment.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
