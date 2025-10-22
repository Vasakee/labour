"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { WhatsAppWidget } from "@/components/whatsapp-widget"
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react"

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have questions or feedback? We'd love to hear from you. Contact us through any of these channels.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Contact Methods */}
            <div className="lg:col-span-1 space-y-6">
              {/* WhatsApp */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">WhatsApp</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Chat with us on WhatsApp for quick responses and support.
                </p>
                <a
                  href="https://wa.me/2348012345678?text=Hello%20Labour%20Recruit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Phone */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Phone</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">Call us during business hours.</p>
                <a
                  href="tel:+2348012345678"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary/5 transition font-medium"
                >
                  <Phone className="w-4 h-4" />
                  +234 801 234 5678
                </a>
              </div>

              {/* Email */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <Mail className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Email</h3>
                </div>
                <p className="text-muted-foreground text-sm mb-4">
                  Send us an email and we'll respond within 24 hours.
                </p>
                <a
                  href="mailto:support@labourrecruit.com"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-blue-600 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-500/5 transition font-medium"
                >
                  <Mail className="w-4 h-4" />
                  support@labourrecruit.com
                </a>
              </div>

              {/* Address */}
              <div className="bg-card rounded-lg p-6 border border-border">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center">
                    <MapPin className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Address</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  123 Business Street
                  <br />
                  Lagos, Nigeria
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <ContactForm />
            </div>
          </div>
        </div>
      </div>

      {/* WhatsApp Widget */}
      <WhatsAppWidget />

      <Footer />
    </main>
  )
}
