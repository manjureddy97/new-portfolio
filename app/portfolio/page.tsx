"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { projects } from "@/lib/projects"
import { ArrowRight } from "lucide-react"
import Image from "next/image"
import { AnimatedBackground } from "@/components/animated-background"
import { ProjectModal } from "@/components/project-modal"
import { useState } from "react"
import type { Project } from "@/lib/projects"

export default function PortfolioPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project)
    setModalOpen(true)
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
              Portfolio
            </div>
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Selected Projects & Case Studies
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Real projects for real clients, solving complex problems across industries.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="container mx-auto px-6 lg:px-8 py-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card
                key={project.id}
                className="overflow-hidden group cursor-pointer hover:shadow-lg transition-shadow backdrop-blur-sm bg-card/80"
                onClick={() => handleProjectClick(project)}
              >
                <div className="relative h-48 bg-muted overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-accent text-accent-foreground uppercase">
                      {project.type === "both" ? "Web & Mobile" : project.type}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs font-medium text-accent mb-2">{project.industry}</div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.summary}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <span key={tech} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center text-sm font-medium text-accent">
                    View Details <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Interested in Working Together?</h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              These projects represent the kind of work I love—challenging problems that require thoughtful solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/contact">
                  Start a Project <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <ProjectModal project={selectedProject} open={modalOpen} onOpenChange={setModalOpen} />

      <Footer />
    </>
  )
}
