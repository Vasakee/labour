import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, Calendar } from "lucide-react"

export function ReportsSection() {
  const reports = [
    {
      title: "User Growth Report",
      description: "Monthly user registration and activity trends",
      lastGenerated: "2025-01-15",
    },
    {
      title: "Revenue Report",
      description: "Payment and subscription revenue analysis",
      lastGenerated: "2025-01-15",
    },
    {
      title: "Job Postings Report",
      description: "Job listings and application statistics",
      lastGenerated: "2025-01-14",
    },
    {
      title: "Platform Performance",
      description: "System performance and user engagement metrics",
      lastGenerated: "2025-01-13",
    },
  ]

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-8">Reports</h2>

      <div className="grid md:grid-cols-2 gap-6">
        {reports.map((report, index) => (
          <Card key={index} className="p-6">
            <h3 className="text-lg font-semibold text-foreground mb-2">{report.title}</h3>
            <p className="text-muted-foreground text-sm mb-4">{report.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>Last generated: {report.lastGenerated}</span>
              </div>
              <Button size="sm" className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
