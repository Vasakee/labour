import { Briefcase, Users, Award, TrendingUp } from "lucide-react"

const services = [
  {
    icon: Briefcase,
    title: "Labour Recruitment",
    description: "We identify and recruit skilled workers across various industries and sectors.",
  },
  {
    icon: Award,
    title: "Professional Training",
    description: "Comprehensive training programs to enhance skills and ensure quality service delivery.",
  },
  {
    icon: Users,
    title: "Labour Outsourcing",
    description: "Flexible staffing solutions tailored to your business needs and timelines.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    description: "Opportunities for workers to develop their careers and increase earning potential.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Comprehensive solutions for both job seekers and employers
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={index}
                className="p-6 bg-card rounded-xl border border-border hover:border-primary/50 transition"
              >
                <Icon className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
