"use client"

import { useState } from "react"
import { MessageCircle, X } from "lucide-react"

export function WhatsAppWidget() {
  const [isOpen, setIsOpen] = useState(false)

  const whatsappNumber = "2348012345678"
  const whatsappMessage = "Hello! I'm interested in Labour Recruit services."

  return (
    <>
      {/* WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition z-40"
        aria-label="Open WhatsApp chat"
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      {/* WhatsApp Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-card rounded-lg shadow-2xl border border-border z-40 overflow-hidden">
          {/* Header */}
          <div className="bg-green-500 text-white p-4 flex items-center justify-between">
            <div>
              <h3 className="font-semibold">Labour Recruit Support</h3>
              <p className="text-xs text-green-100">Typically replies instantly</p>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-green-600 rounded-lg transition">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="h-64 p-4 bg-background overflow-y-auto space-y-4">
            <div className="flex justify-start">
              <div className="bg-muted rounded-lg rounded-tl-none p-3 max-w-xs">
                <p className="text-sm text-foreground">Hello! Welcome to Labour Recruit. How can we help you today?</p>
                <p className="text-xs text-muted-foreground mt-1">10:30 AM</p>
              </div>
            </div>
          </div>

          {/* Input Area */}
          <div className="border-t border-border p-4">
            <a
              href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              Start Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </>
  )
}
