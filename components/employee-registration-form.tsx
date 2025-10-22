"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle, CheckCircle } from "lucide-react"

interface RegistrationFormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  skills: string[]
  experience: string
  location: string
  availability: string
  registrationFee: number
}

interface EmployeeRegistrationFormProps {
  onSubmit: (data: RegistrationFormData) => void
}

const skillOptions = [
  "Construction",
  "Plumbing",
  "Electrical",
  "Carpentry",
  "Welding",
  "Painting",
  "Cleaning",
  "Security",
  "Hospitality",
  "Driving",
  "Landscaping",
  "HVAC",
  "Other",
]

const registrationFees = [
  { tier: "Basic", price: 5000, features: ["Profile listing", "Job alerts", "3 months access"] },
  { tier: "Premium", price: 10000, features: ["Profile listing", "Job alerts", "6 months access", "Priority support"] },
  { tier: "Professional", price: 15000, features: ["All Premium features", "12 months access", "Verified badge"] },
]

export function EmployeeRegistrationForm({ onSubmit }: EmployeeRegistrationFormProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState<RegistrationFormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    skills: [],
    experience: "",
    location: "",
    availability: "full-time",
    registrationFee: 5000,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {}

    if (currentStep === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = "First name is required"
      if (!formData.lastName.trim()) newErrors.lastName = "Last name is required"
      if (!formData.email.trim()) newErrors.email = "Email is required"
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = "Invalid email format"
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required"
    }

    if (currentStep === 2) {
      if (formData.skills.length === 0) newErrors.skills = "Select at least one skill"
      if (!formData.experience) newErrors.experience = "Experience level is required"
      if (!formData.location.trim()) newErrors.location = "Location is required"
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

  const handleSkillToggle = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill) ? prev.skills.filter((s) => s !== skill) : [...prev.skills, skill],
    }))
    if (errors.skills) {
      setErrors((prev) => ({ ...prev, skills: "" }))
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
          <span className={step >= 1 ? "text-foreground font-medium" : "text-muted-foreground"}>Personal Info</span>
          <span className={step >= 2 ? "text-foreground font-medium" : "text-muted-foreground"}>Skills</span>
          <span className={step >= 3 ? "text-foreground font-medium" : "text-muted-foreground"}>Payment Plan</span>
        </div>
      </div>

      {/* Step 1: Personal Information */}
      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-foreground mb-6">Personal Information</h2>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="John"
              />
              {errors.firstName && <p className="text-destructive text-sm mt-1">{errors.firstName}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="Doe"
              />
              {errors.lastName && <p className="text-destructive text-sm mt-1">{errors.lastName}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Email Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="john@example.com"
            />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="+1 (555) 000-0000"
            />
            {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
          </div>
        </div>
      )}

      {/* Step 2: Skills & Experience */}
      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Skills & Experience</h2>

          <div>
            <label className="block text-sm font-medium text-foreground mb-3">Select Your Skills</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {skillOptions.map((skill) => (
                <button
                  key={skill}
                  onClick={() => handleSkillToggle(skill)}
                  className={`p-3 rounded-lg border-2 transition text-sm font-medium ${
                    formData.skills.includes(skill)
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-foreground hover:border-primary/50"
                  }`}
                >
                  {skill}
                </button>
              ))}
            </div>
            {errors.skills && <p className="text-destructive text-sm mt-2">{errors.skills}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Years of Experience</label>
            <select
              name="experience"
              value={formData.experience}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="">Select experience level</option>
              <option value="0-1">0-1 years</option>
              <option value="1-3">1-3 years</option>
              <option value="3-5">3-5 years</option>
              <option value="5-10">5-10 years</option>
              <option value="10+">10+ years</option>
            </select>
            {errors.experience && <p className="text-destructive text-sm mt-1">{errors.experience}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="City, Country"
            />
            {errors.location && <p className="text-destructive text-sm mt-1">{errors.location}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Availability</label>
            <select
              name="availability"
              value={formData.availability}
              onChange={handleInputChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="contract">Contract</option>
              <option value="flexible">Flexible</option>
            </select>
          </div>
        </div>
      )}

      {/* Step 3: Payment Plan Selection */}
      {step === 3 && (
        <div className="space-y-6">
          <h2 className="text-xl font-semibold text-foreground mb-6">Choose Your Registration Plan</h2>

          <div className="grid md:grid-cols-3 gap-4">
            {registrationFees.map((plan) => (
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
