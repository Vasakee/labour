"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle } from "lucide-react"

interface EmployerRegistrationData {
  companyName: string
  companyEmail: string
  companyPhone: string
  industry: string
  companySize: string
  contactPerson: string
  contactEmail: string
  contactPhone: string
  address: string
  city: string
  country: string
  registrationFee: number
}

interface EmployerRegistrationFormProps {
  onSubmit: (data: EmployerRegistrationData) => void
}

const industries = [
  "Construction",
  "Manufacturing",
  "Hospitality",
  "Retail",
  "Healthcare",
  "Transportation",
  "Agriculture",
  "Technology",
  "Cleaning Services",
  "Security",
  "Other",
]

const companySizes = ["1-10 employees", "11-50 employees", "51-200 employees", "201-500 employees", "500+ employees"]

const subscriptionPlans = [
  {
    tier: "Starter",
    price: 10000,
    features: ["Post up to 5 jobs", "Access to worker profiles", "3 months access", "Email support"],
  },
  {
    tier: "Professional",
    price: 25000,
    features: ["Post up to 20 jobs", "Access to worker profiles", "6 months access", "Priority support", "Analytics"],
  },
  {
    tier: "Enterprise",
    price: 50000,
    features: [
      "Unlimited job postings",
      "Full worker database access",
      "12 months access",
      "24/7 support",
      "Advanced analytics",
      "Dedicated account manager",
    ],
  },
]

export function EmployerRegistrationForm({ onSubmit }: EmployerRegistrationFormProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<EmployerRegistrationData>({
    companyName: "",
    companyEmail: "",
    companyPhone: "",
    industry: "",
    companySize: "",
    contactPerson: "",
    contactEmail: "",
    contactPhone: "",
    address: "",
    city: "",
    country: "",
    registrationFee: 10000,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {}

    if (currentStep === 1) {
      if (!formData.companyName.trim()) newErrors.companyName = "Company name is required"
      if (!formData.companyEmail.trim()) newErrors.companyEmail = "Company email is required"
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.companyEmail)) newErrors.companyEmail = "Invalid email format"
      if (!formData.companyPhone.trim()) newErrors.companyPhone = "Company phone is required"
      if (!formData.industry) newErrors.industry = "Industry is required"
      if (!formData.companySize) newErrors.companySize = "Company size is required"
    }

    if (currentStep === 2) {
      if (!formData.contactPerson.trim()) newErrors.contactPerson = "Contact person name is required"
      if (!formData.contactEmail.trim()) newErrors.contactEmail = "Contact email is required"
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) newErrors.contactEmail = "Invalid email format"
      if (!formData.contactPhone.trim()) newErrors.contactPhone = "Contact phone is required"
      if (!formData.address.trim()) newErrors.address = "Address is required"
      if (!formData.city.trim()) newErrors.city = "City is required"
      if (!formData.country.trim()) newErrors.country = "Country is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }))
    }
  }

  const handleFeeSelect = (fee: number) => {
    setFormData((prev) => ({ ...prev, registrationFee: fee }))
  }

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1)
    }
  }

  const handleSubmit = () => {
    if (validateStep(step)) {
      onSubmit(formData)
    }
  }

  return (
    <Card className="p-6 sm:p-8">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between mb-4">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition ${
                  step >= num
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground border border-border"
                }`}
              >
                {num}
              </div>
              {num < 3 && <div className={`flex-1 h-1 mx-2 transition ${step > num ? "bg-primary" : "bg-muted"}`} />}
            </div>
          ))}
        </div>
        <div className="flex justify-between text-sm">
          <span className={step >= 1 ? "text-foreground font-medium" : "text-muted-foreground"}>Company Info</span>
          <span className={step >= 2 ? "text-foreground font-medium" : "text-muted-foreground"}>Contact Details</span>
          <span className={step >= 3 ? "text-foreground font-medium" : "text-muted-foreground"}>Subscription</span>
        </div>
      </div>

      {/* Step 1: Company Information */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground mb-6">Company Information</h2>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Company Name</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Your Company Ltd"
            />
            {errors.companyName && <p className="text-destructive text-sm mt-1">{errors.companyName}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company Email</label>
              <input
                type="email"
                name="companyEmail"
                value={formData.companyEmail}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="company@example.com"
              />
              {errors.companyEmail && <p className="text-destructive text-sm mt-1">{errors.companyEmail}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company Phone</label>
              <input
                type="tel"
                name="companyPhone"
                value={formData.companyPhone}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="+1 (555) 000-0000"
              />
              {errors.companyPhone && <p className="text-destructive text-sm mt-1">{errors.companyPhone}</p>}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Industry</label>
              <select
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select industry</option>
                {industries.map((ind) => (
                  <option key={ind} value={ind}>
                    {ind}
                  </option>
                ))}
              </select>
              {errors.industry && <p className="text-destructive text-sm mt-1">{errors.industry}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Company Size</label>
              <select
                name="companySize"
                value={formData.companySize}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="">Select company size</option>
                {companySizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
              {errors.companySize && <p className="text-destructive text-sm mt-1">{errors.companySize}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Step 2: Contact Details */}
      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground mb-6">Contact Details</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Contact Person Name</label>
              <input
                type="text"
                name="contactPerson"
                value={formData.contactPerson}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="John Doe"
              />
              {errors.contactPerson && <p className="text-destructive text-sm mt-1">{errors.contactPerson}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Contact Email</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="john@example.com"
              />
              {errors.contactEmail && <p className="text-destructive text-sm mt-1">{errors.contactEmail}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Contact Phone</label>
            <input
              type="tel"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="+1 (555) 000-0000"
            />
            {errors.contactPhone && <p className="text-destructive text-sm mt-1">{errors.contactPhone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Street Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="123 Business Street"
            />
            {errors.address && <p className="text-destructive text-sm mt-1">{errors.address}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Lagos"
              />
              {errors.city && <p className="text-destructive text-sm mt-1">{errors.city}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Country</label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Nigeria"
              />
              {errors.country && <p className="text-destructive text-sm mt-1">{errors.country}</p>}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Subscription Plan */}
      {step === 3 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Choose Your Subscription Plan</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {subscriptionPlans.map((plan) => (
              <button
                key={plan.tier}
                onClick={() => handleFeeSelect(plan.price)}
                className={`p-6 rounded-lg border-2 transition text-left ${
                  formData.registrationFee === plan.price
                    ? "border-primary bg-primary/5"
                    : "border-border bg-background hover:border-primary/50"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-foreground">{plan.tier}</h3>
                  {formData.registrationFee === plan.price && <CheckCircle className="w-5 h-5 text-primary" />}
                </div>
                <div className="mb-4">
                  <span className="text-2xl font-bold text-foreground">₦{plan.price.toLocaleString()}</span>
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>

          <div className="bg-muted/50 border border-border rounded-lg p-4 flex gap-3">
            <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            <div className="text-sm text-muted-foreground">
              <p className="font-medium text-foreground mb-1">Secure Payment</p>
              <p>Your payment will be processed securely through Paystack. You'll receive a confirmation email.</p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4 mt-8">
        {step > 1 && (
          <Button onClick={() => setStep(step - 1)} variant="outline" className="flex-1">
            Back
          </Button>
        )}
        {step < 3 ? (
          <Button onClick={handleNext} className="flex-1">
            Next
          </Button>
        ) : (
          <Button onClick={handleSubmit} className="flex-1">
            Proceed to Payment
          </Button>
        )}
      </div>
    </Card>
  )
}
