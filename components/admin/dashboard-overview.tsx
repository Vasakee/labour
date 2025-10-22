import { Card } from "@/components/ui/card"
import { Users, Briefcase, CreditCard, TrendingUp } from "lucide-react"

export function DashboardOverview() {
  const stats = [
    {
      label: "Total Users",
      value: "1,234",
      change: "+12%",
      icon: Users,
      color: "text-blue-500",
    },
    {
      label: "Active Jobs",
      value: "456",
      change: "+8%",
      icon: Briefcase,
      color: "text-green-500",
    },
    {
      label: "Total Revenue",
      value: "₦2.5M",
      change: "+23%",
      icon: CreditCard,
      color: "text-purple-500",
    },
    {
      label: "Conversion Rate",
      value: "3.2%",
      change: "+0.5%",
      icon: TrendingUp,
      color: "text-orange-500",
    },
  ]

  return (
    <div>
      <h2 className="text-3xl font-bold text-foreground mb-8">Dashboard Overview</h2>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-muted-foreground text-sm mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color} opacity-20`} />
              </div>
              <p className="text-sm text-green-600 dark:text-green-400 font-medium">{stat.change} from last month</p>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">User Growth</h3>
          <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Chart placeholder - Integration ready</p>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Revenue Trend</h3>
          <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">Chart placeholder - Integration ready</p>
          </div>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="p-6 mt-6">
        <h3 className="text-lg font-semibold text-foreground mb-4">Recent Activity</h3>
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((item) => (
            <div key={item} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div>
                <p className="text-foreground font-medium">New user registration</p>
                <p className="text-sm text-muted-foreground">User ID: #12{item}45</p>
              </div>
              <span className="text-xs text-muted-foreground">{item} hours ago</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
