"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { EmployerRegistrationForm } from "@/components/employer-registration-form"
import { PaymentModal } from "@/components/payment-modal"

export default function EmployerRegisterPage() {
  const [showPayment, setShowPayment] = useState(false)
  const [registrationData, setRegistrationData] = useState(null)

  const handleRegistrationSubmit = (data: any) => {
    setRegistrationData(data)
    setShowPayment(true)
  }

  const handlePaymentSuccess = () => {
    setShowPayment(false)
    window.location.href = "/dashboard/employer"
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Hire Workers</h1>
            <p className="text-muted-foreground">
              Register your company and start hiring skilled workers for your projects.
            </p>
          </div>
          <EmployerRegistrationForm onSubmit={handleRegistrationSubmit} />
        </div>
      </div>
      {showPayment && (
        <PaymentModal data={registrationData} onSuccess={handlePaymentSuccess} onClose={() => setShowPayment(false)} />
      )}
      <Footer />
    </main>
  )
}
