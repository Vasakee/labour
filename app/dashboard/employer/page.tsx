"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Users, Briefcase, TrendingUp } from "lucide-react"

// Mock posted jobs
const mockPostedJobs = [
  {
    id: 1,
    title: "Construction Workers",
    status: "Active",
    applicants: 12,
    posted: "3 days ago",
    quantity: 5,
  },
  {
    id: 2,
    title: "Plumbers",
    status: "Active",
    applicants: 8,
    posted: "1 week ago",
    quantity: 3,
  },
  {
    id: 3,
    title: "Electricians",
    status: "Filled",
    applicants: 15,
    posted: "2 weeks ago",
    quantity: 2,
  },
]

export default function EmployerDashboard() {
  const [showPostJob, setShowPostJob] = useState(false)

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-12">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Employer Dashboard</h1>
              <p className="text-muted-foreground">
                Manage your job postings and find the right workers for your projects.
              </p>
            </div>
            <Button onClick={() => setShowPostJob(true)} className="flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Post a Job
            </Button>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-muted-foreground text-sm mb-2">Active Jobs</div>
                  <div className="text-3xl font-bold text-foreground">2</div>
                </div>
                <Briefcase className="w-10 h-10 text-primary/20" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-muted-foreground text-sm mb-2">Total Applicants</div>
                  <div className="text-3xl font-bold text-foreground">35</div>
                </div>
                <Users className="w-10 h-10 text-primary/20" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-muted-foreground text-sm mb-2">Workers Hired</div>
                  <div className="text-3xl font-bold text-foreground">8</div>
                </div>
                <TrendingUp className="w-10 h-10 text-primary/20" />
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-muted-foreground text-sm mb-2">Subscription</div>
                  <div className="text-lg font-bold text-primary">Professional</div>
                </div>
              </div>
            </Card>
          </div>

          {/* Posted Jobs */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Your Job Postings</h2>
            <div className="space-y-4">
              {mockPostedJobs.map((job) => (
                <Card key={job.id} className="p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{job.title}</h3>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            job.status === "Active"
                              ? "bg-green-500/20 text-green-700 dark:text-green-400"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {job.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                        <div>
                          <span className="font-medium text-foreground">{job.quantity}</span> positions needed
                        </div>
                        <div>
                          <span className="font-medium text-foreground">{job.applicants}</span> applicants
                        </div>
                        <div>Posted {job.posted}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        View Applicants
                      </Button>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Post Job Modal */}
          {showPostJob && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <Card className="max-w-2xl w-full p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Post a New Job</h2>
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Job Title</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="e.g., Construction Workers"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Number of Workers Needed</label>
                    <input
                      type="number"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="5"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">Job Description</label>
                    <textarea
                      className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                      rows={4}
                      placeholder="Describe the job requirements and responsibilities..."
                    />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Daily Rate (₦)</label>
                      <input
                        type="number"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="15000"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Location</label>
                      <input
                        type="text"
                        className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        placeholder="Lagos, Nigeria"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => setShowPostJob(false)} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                  <Button onClick={() => setShowPostJob(false)} className="flex-1">
                    Post Job
                  </Button>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  )
}
