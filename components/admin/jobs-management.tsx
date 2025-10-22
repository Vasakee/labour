"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Search, Edit, Trash2, Eye } from "lucide-react"

const mockJobs = [
  {
    id: 1,
    title: "Construction Workers",
    company: "BuildCo Ltd",
    status: "Active",
    applicants: 12,
    posted: "2025-01-15",
  },
  {
    id: 2,
    title: "Plumbers",
    company: "Home Services",
    status: "Active",
    applicants: 8,
    posted: "2025-01-10",
  },
  {
    id: 3,
    title: "Electricians",
    company: "Power Solutions",
    status: "Filled",
    applicants: 15,
    posted: "2025-01-05",
  },
]

export function JobsManagement() {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredJobs = mockJobs.filter(
    (job) =>
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold text-foreground">Jobs Management</h2>
        <Button>Post New Job</Button>
      </div>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="flex items-center gap-2 bg-muted rounded-lg px-4 py-2">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 bg-transparent text-foreground outline-none"
          />
        </div>
      </Card>

      {/* Jobs Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Job Title</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Company</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Status</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Applicants</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Posted</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJobs.map((job) => (
                <tr key={job.id} className="border-b border-border hover:bg-muted/50 transition">
                  <td className="px-6 py-4 text-foreground font-medium">{job.title}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{job.company}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        job.status === "Active"
                          ? "bg-green-500/20 text-green-700 dark:text-green-400"
                          : "bg-gray-500/20 text-gray-700 dark:text-gray-400"
                      }`}
                    >
                      {job.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-foreground font-medium">{job.applicants}</td>
                  <td className="px-6 py-4 text-muted-foreground text-sm">{job.posted}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-muted rounded-lg transition">
                        <Eye className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition">
                        <Edit className="w-4 h-4 text-foreground" />
                      </button>
                      <button className="p-2 hover:bg-muted rounded-lg transition">
                        <Trash2 className="w-4 h-4 text-destructive" />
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
