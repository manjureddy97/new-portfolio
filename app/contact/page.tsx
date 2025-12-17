"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { Mail, MessageSquare, Clock, Shield } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    projectType: "",
    budget: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted:", formData)
    alert("Thank you for your interest! I'll get back to you within 24 hours.")
  }

  return (
    <>
      <Header />
      <AnimatedBackground />
      <main className="min-h-screen pt-16 relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
              Contact
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Let's Build Something Exceptional
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              I'm always interested in hearing about meaningful projects and long-term partnerships.
            </p>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="container mx-auto px-6 lg:px-8 pb-16">
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl">
            <Card className="p-6 text-center">
              <Clock className="h-8 w-8 mx-auto mb-3 text-accent" />
              <div className="text-sm font-semibold mb-1">24-Hour Response</div>
              <div className="text-xs text-muted-foreground">Initial consultation within one business day</div>
            </Card>
            <Card className="p-6 text-center">
              <Shield className="h-8 w-8 mx-auto mb-3 text-accent" />
              <div className="text-sm font-semibold mb-1">NDA Available</div>
              <div className="text-xs text-muted-foreground">Your ideas are protected</div>
            </Card>
            <Card className="p-6 text-center">
              <MessageSquare className="h-8 w-8 mx-auto mb-3 text-accent" />
              <div className="text-sm font-semibold mb-1">No Obligation</div>
              <div className="text-xs text-muted-foreground">Free initial consultation</div>
            </Card>
            <Card className="p-6 text-center">
              <Mail className="h-8 w-8 mx-auto mb-3 text-accent" />
              <div className="text-sm font-semibold mb-1">Direct Access</div>
              <div className="text-xs text-muted-foreground">You work directly with me</div>
            </Card>
          </div>
        </section>

        {/* Contact Form */}
        <section className="container mx-auto px-6 lg:px-8 py-16">
          <div className="max-w-2xl">
            <Card className="p-8">
              <h2 className="text-2xl font-bold mb-6">Schedule a Consultation</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Smith"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company / Organization</Label>
                  <Input
                    id="company"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Your company name"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="projectType">Project Type *</Label>
                    <select
                      id="projectType"
                      required
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select a type</option>
                      <option value="web-app">Web Application</option>
                      <option value="mobile-app">Mobile Application</option>
                      <option value="enterprise">Enterprise Software</option>
                      <option value="cloud">Cloud & DevOps</option>
                      <option value="consulting">Technical Consulting</option>
                      <option value="maintenance">Maintenance & Support</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Budget Range</Label>
                    <select
                      id="budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <option value="">Select a range</option>
                      <option value="under-25k">Under $25k</option>
                      <option value="25k-50k">$25k - $50k</option>
                      <option value="50k-100k">$50k - $100k</option>
                      <option value="100k-plus">$100k+</option>
                      <option value="flexible">Flexible / TBD</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Project Details *</Label>
                  <Textarea
                    id="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, challenges you're facing, and what you're looking to achieve..."
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to be contacted about your project. I respect your privacy and
                  won't share your information.
                </p>
              </form>
            </Card>
          </div>
        </section>

        {/* Alternative Contact */}
        <section className="container mx-auto px-6 lg:px-8 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl font-bold mb-4">Prefer Email?</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              You can also reach me directly at{" "}
              <a href="mailto:aaxiomcrest@gmail.com" className="text-accent hover:underline font-medium">
                aaxiomcrest@gmail.com
              </a>
            </p>
            <p className="text-sm text-muted-foreground">
              I typically respond within 24 hours on business days. For urgent matters, please mention "URGENT" in your
              subject line.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
