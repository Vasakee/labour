"use client"

import { useState } from "react"
import { X, AlertCircle, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PaymentModalProps {
  data: any
  onSuccess: () => void
  onClose: () => void
}

export function PaymentModal({ data, onSuccess, onClose }: PaymentModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<"paystack" | "bank">("")
  const [isProcessing, setIsProcessing] = useState(false)
  const [paymentStatus, setPaymentStatus] = useState<"idle" | "processing" | "success" | "error">("idle")

  const handlePayment = async () => {
    if (!paymentMethod) return

    setIsProcessing(true)
    setPaymentStatus("processing")

    // Simulate payment processing
    setTimeout(() => {
      // In production, this would integrate with Paystack API
      console.log("[v0] Processing payment with method:", paymentMethod)
      console.log("[v0] Registration data:", data)

      // Simulate success
      setPaymentStatus("success")
      setTimeout(() => {
        onSuccess()
      }, 2000)
    }, 2000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-card rounded-lg max-w-md w-full p-6 sm:p-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-foreground">Complete Payment</h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-lg transition" disabled={isProcessing}>
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {paymentStatus === "idle" && (
          <>
            {/* Payment Summary */}
            <div className="bg-muted/50 rounded-lg p-4 mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-muted-foreground">Registration Fee:</span>
                <span className="font-semibold text-foreground">₦{data?.registrationFee?.toLocaleString()}</span>
              </div>
              <div className="border-t border-border pt-2 mt-2 flex justify-between">
                <span className="font-semibold text-foreground">Total:</span>
                <span className="text-lg font-bold text-primary">₦{data?.registrationFee?.toLocaleString()}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3 mb-6">
              <label className="block">
                <input
                  type="radio"
                  name="payment"
                  value="paystack"
                  checked={paymentMethod === "paystack"}
                  onChange={(e) => setPaymentMethod(e.target.value as "paystack")}
                  className="mr-3"
                />
                <span className="text-foreground font-medium">Paystack</span>
                <span className="text-muted-foreground text-sm ml-2">(Card, Bank Transfer, USSD)</span>
              </label>
              <label className="block">
                <input
                  type="radio"
                  name="payment"
                  value="bank"
                  checked={paymentMethod === "bank"}
                  onChange={(e) => setPaymentMethod(e.target.value as "bank")}
                  className="mr-3"
                />
                <span className="text-foreground font-medium">Bank Transfer</span>
                <span className="text-muted-foreground text-sm ml-2">(Direct bank payment)</span>
              </label>
            </div>

            {/* Info Box */}
            <div className="bg-muted/50 border border-border rounded-lg p-4 flex gap-3 mb-6">
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground">
                Your payment is secure and encrypted. You'll receive a confirmation email immediately after payment.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
              <Button onClick={onClose} variant="outline" className="flex-1 bg-transparent">
                Cancel
              </Button>
              <Button onClick={handlePayment} disabled={!paymentMethod} className="flex-1">
                Pay Now
              </Button>
            </div>
          </>
        )}

        {paymentStatus === "processing" && (
          <div className="text-center py-8">
            <div className="inline-block">
              <div className="w-12 h-12 border-4 border-muted border-t-primary rounded-full animate-spin mb-4"></div>
            </div>
            <p className="text-foreground font-medium">Processing your payment...</p>
            <p className="text-muted-foreground text-sm mt-2">Please do not close this window</p>
          </div>
        )}

        {paymentStatus === "success" && (
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <p className="text-foreground font-bold text-lg mb-2">Payment Successful!</p>
            <p className="text-muted-foreground text-sm mb-6">
              Your registration is complete. Redirecting to your dashboard...
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
