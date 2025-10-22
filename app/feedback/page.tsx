"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FeedbackForm } from "@/components/feedback-form"
import { Card } from "@/components/ui/card"
import { Star, MessageSquare, ThumbsUp } from "lucide-react"

export default function FeedbackPage() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Header />
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Share Your Feedback</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Your feedback helps us improve our services. Tell us what you think about Labour Recruit.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Feedback Form */}
            <div className="lg:col-span-2">
              <FeedbackForm />
            </div>

            {/* Info Cards */}
            <div className="space-y-6">
              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Rate Us</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Share your experience with a rating to help other users make informed decisions.
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Share Details</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Tell us specifically what you liked or what we can improve.
                </p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center">
                    <ThumbsUp className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">Make Impact</h3>
                </div>
                <p className="text-muted-foreground text-sm">
                  Your feedback directly influences our product development and improvements.
                </p>
              </Card>
            </div>
          </div>

          {/* Recent Feedback */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">Recent Feedback</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  name: "John Doe",
                  role: "Worker",
                  rating: 5,
                  comment: "Great platform! Found a job within days of registration. Highly recommended!",
                },
                {
                  name: "Jane Smith",
                  role: "Employer",
                  rating: 5,
                  comment: "Easy to use and found qualified workers quickly. Excellent service!",
                },
                {
                  name: "Mike Johnson",
                  role: "Worker",
                  rating: 4,
                  comment: "Good experience overall. Would appreciate more job categories.",
                },
                {
                  name: "Sarah Williams",
                  role: "Employer",
                  rating: 5,
                  comment: "Professional platform with reliable workers. Very satisfied!",
                },
              ].map((feedback, index) => (
                <Card key={index} className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-semibold text-foreground">{feedback.name}</h3>
                      <p className="text-xs text-muted-foreground">{feedback.role}</p>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(feedback.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground text-sm">{feedback.comment}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
