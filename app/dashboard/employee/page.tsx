"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MapPin, Clock, DollarSign } from "lucide-react"

// Mock job listings
const mockJobs = [
  {
    id: 1,
    title: "Construction Worker",
    company: "BuildCo Ltd",
    location: "Lagos, Nigeria",
    type: "Full-time",
    rate: "₦15,000/day",
    description: "Experienced construction worker needed for residential project",
    posted: "2 hours ago",
  },
  {
    id: 2,
    title: "Plumber",
    company: "Home Services",
    location: "Abuja, Nigeria",
    type: "Contract",
    rate: "₦12,000/day",
    description: "Skilled plumber for commercial building maintenance",
    posted: "5 hours ago",
  },
  {
    id: 3,
    title: "Electrician",
    company: "Power Solutions",
    location: "Lagos, Nigeria",
    type: "Part-time",
    rate: "₦18,000/day",
    description: "Certified electrician for industrial installation",
    posted: "1 day ago",
  },
]

export default function EmployeeDashboard() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Welcome Back!</h1>
            <p className="text-muted-foreground">
              Browse available job opportunities and apply for positions that match your skills.
            </p>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <Card className="p-6">
              <div className="text-muted-foreground text-sm mb-2">Profile Views</div>
              <div className="text-3xl font-bold text-foreground">24</div>
            </Card>
            <Card className="p-6">
              <div className="text-muted-foreground text-sm mb-2">Applications</div>
              <div className="text-3xl font-bold text-foreground">3</div>
            </Card>
            <Card className="p-6">
              <div className="text-muted-foreground text-sm mb-2">Jobs Completed</div>
              <div className="text-3xl font-bold text-foreground">12</div>
            </Card>
            <Card className="p-6">
              <div className="text-muted-foreground text-sm mb-2">Total Earnings</div>
              <div className="text-3xl font-bold text-primary">₦180,000</div>
            </Card>
          </div>

          {/* Available Jobs */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Available Jobs</h2>
            <div className="space-y-4">
              {mockJobs.map((job) => (
                <Card key={job.id} className="p-6 hover:border-primary/50 transition">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2">{job.title}</h3>
                      <p className="text-muted-foreground text-sm mb-4">{job.company}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-3">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {job.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-4 h-4" />
                          {job.rate}
                        </div>
                      </div>
                      <p className="text-foreground text-sm">{job.description}</p>
                      <p className="text-xs text-muted-foreground mt-2">Posted {job.posted}</p>
                    </div>
                    <Button className="sm:self-start">Apply Now</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
