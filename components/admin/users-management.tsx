"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, MoreVertical, Eye, Ban } from "lucide-react"

const mockUsers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    type: "Worker",
    status: "Active",
    joined: "2025-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    type: "Employer",
    status: "Active",
    joined: "2025-01-10",
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike@example.com",
    type: "Worker",
    status: "Inactive",
    joined: "2025-01-05",
  },
  {
    id: 4,
    name: "Sarah Williams",
    email: "sarah@example.com",
    type: "Employer",
    status: "Active",
    joined: "2024-12-28",
  },
]

export function UsersManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredUsers = mockUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold text-foreground">Users Management</h2>
        <Button>Add New User</Button>
      </div>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-2">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent text-foreground outline-none"
          />
        </div>
      </Card>

      {/* Users Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Name</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Type</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Joined</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id} className="border-b border-border hover:bg-muted/50 transition">
                  <td className="px-6 py-4 text-foreground font-medium">{user.name}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{user.email}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.type === "Worker"
                          ? "bg-blue-500/20 text-blue-700 dark:text-blue-400"
                          : "bg-purple-500/20 text-purple-700 dark:text-purple-400"
                      }`}
                    >
                      {user.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        user.status === "Active"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400"
                          : "bg-gray-500/20 text-gray-700 dark:text-gray-400"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{user.joined}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-muted rounded-lg transition">
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition">
                        <Ban className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition">
                        <MoreVertical className="w-4 h-4 text-foreground" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
