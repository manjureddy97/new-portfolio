"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion } from "framer-motion"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

export default function AboutPage() {
  return (
    <>
      <AnimatedBackground />
      <Header />
      <main className="min-h-screen pt-16">
        {/* Hero Section */}
        <section className="container mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <motion.div {...fadeInUp} className="max-w-4xl">
            <div className="inline-block mb-8 px-6 py-2 rounded-full glass-effect text-sm font-medium border border-primary/20">
              About Manju Reedy
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold tracking-tight mb-8 text-balance leading-tight">
              <span className="gradient-text">8+ Years</span> of Building Software That Matters
            </h1>
          </motion.div>
        </section>

        {/* Story Section */}
        <section className="container mx-auto px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <div className="space-y-8 text-xl text-muted-foreground leading-relaxed">
              <p>
                I'm Manju Reddy, a Senior Software Engineer with 8+ years of experience building enterprise-scale web, mobile,
                cloud, and AI-powered platforms. My journey started as a UI/UX Designer and evolved into full-stack
                development, where I discovered my passion for creating scalable architectures and solving complex
                technical challenges.
              </p>
              <p>
                Throughout my career, I've had the privilege of working across diverse domains—from observability
                platforms and AI-powered job portals to board governance systems and scholarship tracking platforms.
                I've built systems that handle millions of users, automated workflows that save hours of manual work,
                and architected solutions that drive real business outcomes.
              </p>
              <p>
                What drives me is not just writing code, but understanding the business context, anticipating future
                needs, and building systems that teams can maintain and evolve. I've led technical teams, mentored
                junior engineers, and guided product strategy from concept to deployment across startups and
                enterprises.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Philosophy Section */}
        <section className="py-32 lg:py-40 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5" />
          <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl lg:text-5xl font-bold mb-10">My Engineering Philosophy</h2>
              <div className="space-y-8 text-xl text-muted-foreground leading-relaxed">
                <p>
                  <strong className="text-foreground font-bold">Quality over speed.</strong> While I move quickly, I
                  never sacrifice the fundamentals—proper architecture, security, testing, and documentation. Cutting
                  corners today creates technical debt tomorrow.
                </p>
                <p>
                  <strong className="text-foreground font-bold">Pragmatism over perfectionism.</strong> The best
                  solution is often the simplest one that meets the requirements. I favor boring, proven technologies
                  over the latest hype when stability matters.
                </p>
                <p>
                  <strong className="text-foreground font-bold">Communication is code.</strong> Technical excellence
                  means nothing if stakeholders don't understand the tradeoffs and decisions being made. I translate
                  complex technical concepts into clear business language.
                </p>
                <p>
                  <strong className="text-foreground font-bold">Continuous learning.</strong> Technology evolves
                  rapidly, and so do I. From UI/UX design to full-stack development to AI integration, I've continuously
                  expanded my expertise to deliver modern, cutting-edge solutions.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="container mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-10">Technical Expertise</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-12">
              My experience spans the full software development lifecycle, with deep expertise in modern web
              technologies, mobile development, cloud infrastructure, AI integration, and observability platforms.
            </p>

            <div className="space-y-10">
              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">Frontend Development</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  React.js, Next.js (12-14), JavaScript, TypeScript, Redux, Tailwind CSS, creating responsive and
                  performant user interfaces.
                </p>
              </div>

              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">Backend Development</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Python, Django, Django REST Framework (DRF), FastAPI, Node.js, GraphQL, building scalable APIs and
                  microservices architectures.
                </p>
              </div>

              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">Mobile Development</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  React Native, Expo, Redux, building cross-platform iOS and Android applications with offline-first
                  capabilities.
                </p>
              </div>

              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">Databases & Storage</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  PostgreSQL, MySQL, MongoDB, SQLite, Redis, pgvector, Qdrant, designing efficient data models and
                  optimizing queries.
                </p>
              </div>

              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">Cloud & DevOps</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  AWS (Lambda, S3, RDS, CloudWatch, SNS, SES), Azure, GCP, Docker, Kubernetes, CI/CD pipelines, Jenkins,
                  SonarQube.
                </p>
              </div>

              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">Observability & Automation</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Datadog dashboards, monitors, logs, metrics, Datadog APIs, Python automation scripts for SRE
                  workflows.
                </p>
              </div>

              <div className="p-8 glass-effect rounded-2xl border border-primary/10">
                <h3 className="text-2xl font-bold mb-4 text-primary">AI & Machine Learning</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  OpenAI, Groq, RAG pipelines, multi-agent systems, vector databases, LLM integrations for intelligent
                  applications.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-8">Let's Work Together</h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              I'm always interested in hearing about challenging projects and meaningful partnerships.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-10 py-7 rounded-full"
                  asChild
                >
                  <Link href="/contact">
                    Start a Conversation <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-10 py-7 rounded-full border-2 border-primary/30 glass-effect bg-transparent"
                  asChild
                >
                  <Link href="/services">View Services</Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
