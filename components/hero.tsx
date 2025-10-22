import Link from "next/link"

export function Hero() {
  return (
    <section className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Connect Talent with Opportunity
            </h1>
            <p className="text-lg text-muted-foreground mb-8 text-balance">
              We recruit, train, and outsource labour of all kinds. Whether you're looking for work or need skilled
              workers, we bridge the gap with trusted professionals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/register/employee"
                className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition text-center font-medium"
              >
                Register as Worker
              </Link>
              <Link
                href="/register/employer"
                className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/5 transition text-center font-medium"
              >
                Hire Workers
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl p-12 aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">👥</div>
                <p className="text-foreground font-semibold">Connecting Workers & Employers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
