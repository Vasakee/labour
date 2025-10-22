import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-balance">Ready to Get Started?</h2>
        <p className="text-lg mb-8 opacity-90 text-balance">
          Join thousands of workers and employers who trust us for quality labour solutions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/register/employee"
            className="px-8 py-3 bg-primary-foreground text-primary rounded-lg hover:opacity-90 transition font-medium"
          >
            Register as Worker
          </Link>
          <Link
            href="/register/employer"
            className="px-8 py-3 border border-primary-foreground rounded-lg hover:bg-primary-foreground/10 transition font-medium"
          >
            Hire Workers Now
          </Link>
        </div>
      </div>
    </section>
  )
}
