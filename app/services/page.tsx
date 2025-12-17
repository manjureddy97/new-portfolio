"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { AnimatedBackground } from "@/components/animated-background"

export default function ServicesPage() {
  const services = [
    {
      title: "Web Application Development",
      description: "Building modern, responsive web applications that scale with your business.",
      problems: [
        "Need a web platform that handles thousands of concurrent users",
        "Legacy system requiring modernization",
        "Complex user workflows requiring intuitive interfaces",
      ],
      outcomes: [
        "Scalable architecture designed for growth",
        "Fast, responsive user experiences",
        "Maintainable codebase with comprehensive documentation",
      ],
    },
    {
      title: "Mobile App Development",
      description: "Creating native and cross-platform mobile experiences that users love.",
      problems: [
        "Expanding to mobile without rebuilding from scratch",
        "Need consistent experience across iOS and Android",
        "Performance-critical mobile applications",
      ],
      outcomes: [
        "Native-quality performance across platforms",
        "Reduced development time and costs",
        "Seamless integration with existing systems",
      ],
    },
    {
      title: "Enterprise Software Solutions",
      description: "Architecting complex systems for large-scale business operations.",
      problems: [
        "Disconnected systems causing operational inefficiencies",
        "Manual processes slowing down your team",
        "Need for custom solutions that off-the-shelf software can't provide",
      ],
      outcomes: [
        "Streamlined workflows and automation",
        "Real-time data synchronization",
        "Measurable productivity improvements",
      ],
    },
    {
      title: "Cloud & DevOps Architecture",
      description: "Designing and implementing cloud infrastructure for reliability and scale.",
      problems: [
        "Infrastructure costs spiraling out of control",
        "Deployments taking hours instead of minutes",
        "Lack of monitoring and observability",
      ],
      outcomes: [
        "Reduced infrastructure costs by up to 40%",
        "Automated CI/CD pipelines for rapid deployment",
        "Comprehensive monitoring and alerting",
      ],
    },
    {
      title: "Product Engineering & Consulting",
      description: "Strategic technical guidance for product development and architecture decisions.",
      problems: [
        "Unsure which technology stack to choose",
        "Need validation of technical approach",
        "Scaling challenges as user base grows",
      ],
      outcomes: [
        "Clear technical roadmap aligned with business goals",
        "Risk mitigation through proven patterns",
        "Confidence in architectural decisions",
      ],
    },
    {
      title: "Maintenance & Long-Term Support",
      description: "Ongoing support, optimization, and evolution of existing systems.",
      problems: [
        "Application performance degrading over time",
        "Security vulnerabilities need addressing",
        "Features need updating but internal team is overwhelmed",
      ],
      outcomes: [
        "Proactive monitoring and issue resolution",
        "Regular security updates and patches",
        "Continuous performance optimization",
      ],
    },
  ]

  return (
    <>
      <Header />
      <AnimatedBackground />
      <main className="min-h-screen pt-16 relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-block mb-6 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
              Services
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Comprehensive Software Engineering Services
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              From concept to deployment and beyond, I provide full-spectrum engineering services tailored to your
              business needs.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="container mx-auto px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-8">
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                <div className="mb-6">
                  <h4 className="text-sm font-semibold mb-3 text-accent">Problems I Solve:</h4>
                  <ul className="space-y-2">
                    {service.problems.map((problem, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-accent" />
                        <span>{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-sm font-semibold mb-3">Expected Outcomes:</h4>
                  <ul className="space-y-2">
                    {service.outcomes.map((outcome, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start">
                        <CheckCircle2 className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Process Section */}
        <section className="bg-secondary/30 py-24 lg:py-32">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-12 text-center">How I Work</h2>
              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-semibold mb-3">1. Discovery & Planning</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We start with a deep dive into your business goals, technical requirements, and constraints. I'll
                    assess your current systems, identify opportunities, and propose a clear path forward.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">2. Architecture & Design</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Based on requirements, I design the technical architecture, choose appropriate technologies, and
                    create detailed implementation plans. You'll get clear documentation of all major decisions and
                    tradeoffs.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">3. Development & Testing</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    I build iteratively, with regular check-ins and demos. Quality is built in from day one through
                    comprehensive testing, code review, and performance optimization.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">4. Deployment & Support</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Smooth launches through careful planning, staged rollouts, and monitoring. I provide ongoing support
                    to ensure everything runs smoothly and can scale as needed.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Let's discuss your project and find the right approach for your needs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/portfolio">See My Work</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
