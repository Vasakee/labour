"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { EmployeeRegistrationForm } from "@/components/employee-registration-form"
import { PaymentModal } from "@/components/payment-modal"

export default function EmployeeRegisterPage() {
  const [showPayment, setShowPayment] = useState(false)
  const [registrationData, setRegistrationData] = useState(null)

  const handleRegistrationSubmit = (data: any) => {
    setRegistrationData(data)
    setShowPayment(true)
  }

  const handlePaymentSuccess = () => {
    setShowPayment(false)
    // Here you would typically redirect to a success page or dashboard
    window.location.href = "/dashboard/employee"
  }

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">Join as a Worker</h1>
            <p className="text-muted-foreground">
              Register your profile and start finding work opportunities that match your skills.
            </p>
          </div>
          <EmployeeRegistrationForm onSubmit={handleRegistrationSubmit} />
        </div>
      </div>
      {showPayment && (
        <PaymentModal data={registrationData} onSuccess={handlePaymentSuccess} onClose={() => setShowPayment(false)} />
      )}
      <Footer />
    </main>
  )
}
