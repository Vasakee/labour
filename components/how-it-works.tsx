const workerSteps = [
  { title: "Register", description: "Create your profile and showcase your skills" },
  { title: "Get Verified", description: "Complete our verification process" },
  { title: "Find Work", description: "Browse and apply for available opportunities" },
  { title: "Earn", description: "Get paid securely for your work" },
]

const employerSteps = [
  { title: "Sign Up", description: "Create your employer account" },
  { title: "Post Jobs", description: "Describe your labour requirements" },
  { title: "Hire Workers", description: "Review profiles and select the best fit" },
  { title: "Manage", description: "Track progress and manage your team" },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-16 text-center text-balance">How It Works</h2>

        <div className="grid md:grid-cols-2 gap-12">
          {/* For Workers */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">For Workers</h3>
            <div className="space-y-6">
              {workerSteps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{step.title}</h4>
                    <p className="text-muted-foreground mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8">For Employers</h3>
            <div className="space-y-6">
              {employerSteps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary text-primary-foreground font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-foreground">{step.title}</h4>
                    <p className="text-muted-foreground mt-1">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
