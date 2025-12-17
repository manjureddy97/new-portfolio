import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { projects } from "@/lib/projects"
import { ArrowLeft, ArrowRight, CheckCircle2, Monitor, Smartphone } from "lucide-react"
import { notFound } from "next/navigation"
import Image from "next/image"
import { AnimatedBackground } from "@/components/animated-background"

interface ProjectPageProps {
  params: Promise<{ id: string }>
  searchParams: Promise<{ platform?: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    id: project.id,
  }))
}

export default async function ProjectPage({ params, searchParams }: ProjectPageProps) {
  const { id } = await params
  const { platform } = await searchParams
  const project = projects.find((p) => p.id === id)

  if (!project) {
    notFound()
  }

  const platformType = (platform as "web" | "mobile") || (project.type === "both" ? "web" : project.type)
  const platformData = platformType === "web" ? project.web : project.mobile
  const showPlatformData = platformData && (project.type === "both" || project.type === platformType)

  const currentIndex = projects.findIndex((p) => p.id === id)
  const nextProject = projects[(currentIndex + 1) % projects.length]

  return (
    <>
      <Header />
      <AnimatedBackground />
      <main className="min-h-screen pt-16 relative z-10">
        {/* Navigation */}
        <section className="container mx-auto px-6 lg:px-8 py-8">
          <Button variant="ghost" asChild className="hover:text-primary">
            <Link href="/portfolio">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Portfolio
            </Link>
          </Button>
        </section>

        {/* Hero Section */}
        <section className="container mx-auto px-6 lg:px-8 py-12">
          <div className="mb-6 flex items-center gap-3 flex-wrap">
            <span className="text-sm font-medium text-accent">{project.industry}</span>
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-primary to-accent text-white uppercase flex items-center gap-2">
              {platformType === "web" ? (
                <>
                  <Monitor className="w-3 h-3" />
                  Web Application
                </>
              ) : (
                <>
                  <Smartphone className="w-3 h-3" />
                  Mobile Application
                </>
              )}
            </span>
          </div>
          <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight mb-6 text-balance">
            {project.title}
          </h1>

          {project.type === "both" && (
            <div className="flex gap-3 mb-8">
              <Button variant={platformType === "web" ? "default" : "outline"} asChild className="hover-lift">
                <Link href={`/portfolio/${project.id}?platform=web`}>
                  <Monitor className="mr-2 h-4 w-4" />
                  Web Version
                </Link>
              </Button>
              <Button variant={platformType === "mobile" ? "default" : "outline"} asChild className="hover-lift">
                <Link href={`/portfolio/${project.id}?platform=mobile`}>
                  <Smartphone className="mr-2 h-4 w-4" />
                  Mobile Version
                </Link>
              </Button>
            </div>
          )}

          <div className="relative w-full h-[400px] rounded-xl overflow-hidden mb-8 bg-muted/50 border border-primary/10">
            <Image src={project.image || "/placeholder.svg"} alt={project.title} fill className="object-cover" />
          </div>

          <div className="flex flex-wrap gap-2">
            {(showPlatformData ? platformData.technologies : project.technologies).map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg bg-secondary/50 backdrop-blur-sm text-secondary-foreground text-sm font-medium border border-primary/10 hover:border-primary/30 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {showPlatformData ? (
          <>
            {/* Description */}
            <section className="container mx-auto px-6 lg:px-8 py-12">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-6 gradient-text">Description</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">{platformData.description}</p>
              </div>
            </section>

            {/* Key Features */}
            <section className="backdrop-blur-sm bg-secondary/30 py-16">
              <div className="container mx-auto px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h2 className="text-3xl font-bold mb-8 gradient-text">Key Features</h2>
                  <div className="grid gap-4">
                    {platformData.features.map((feature, index) => (
                      <Card key={index} className="p-6 glass-effect border-primary/10 hover-lift">
                        <div className="flex items-start gap-4">
                          <CheckCircle2 className="h-6 w-6 mt-1 flex-shrink-0 text-accent" />
                          <p className="text-lg leading-relaxed">{feature}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Results */}
            <section className="container mx-auto px-6 lg:px-8 py-16">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-8 gradient-text">Results & Impact</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {platformData.results.map((result, index) => (
                    <Card key={index} className="p-6 glass-effect border-primary/10 hover-lift">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                          <CheckCircle2 className="h-5 w-5 text-white" />
                        </div>
                        <p className="leading-relaxed text-lg">{result}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </section>
          </>
        ) : (
          <>
            {/* Overview */}
            <section className="container mx-auto px-6 lg:px-8 py-12">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-6 gradient-text">Project Overview</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">{project.overview}</p>
              </div>
            </section>

            {/* Challenge */}
            <section className="backdrop-blur-sm bg-secondary/30 py-16">
              <div className="container mx-auto px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h2 className="text-3xl font-bold mb-6 gradient-text">The Challenge</h2>
                  <p className="text-xl text-muted-foreground leading-relaxed">{project.challenge}</p>
                </div>
              </div>
            </section>

            {/* Solution */}
            <section className="container mx-auto px-6 lg:px-8 py-16">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-6 gradient-text">The Solution</h2>
                <p className="text-xl text-muted-foreground leading-relaxed mb-8">{project.solution}</p>

                <h3 className="text-2xl font-semibold mb-6">Key Features</h3>
                <div className="grid gap-4">
                  {project.features.map((feature, index) => (
                    <Card key={index} className="p-6 glass-effect border-primary/10 hover-lift">
                      <div className="flex items-start gap-4">
                        <CheckCircle2 className="h-6 w-6 mt-1 flex-shrink-0 text-accent" />
                        <p className="text-lg leading-relaxed">{feature}</p>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </section>

            {/* Results */}
            <section className="backdrop-blur-sm bg-secondary/30 py-16">
              <div className="container mx-auto px-6 lg:px-8">
                <div className="max-w-3xl">
                  <h2 className="text-3xl font-bold mb-8 gradient-text">Measurable Results</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    {project.results.map((result, index) => (
                      <Card key={index} className="p-6 glass-effect border-primary/10 hover-lift">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                            <CheckCircle2 className="h-5 w-5 text-white" />
                          </div>
                          <p className="leading-relaxed text-lg">{result}</p>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Long-term Impact */}
            <section className="container mx-auto px-6 lg:px-8 py-16">
              <div className="max-w-3xl">
                <h2 className="text-3xl font-bold mb-6 gradient-text">Long-Term Value</h2>
                <p className="text-xl text-muted-foreground leading-relaxed">{project.longTerm}</p>
              </div>
            </section>
          </>
        )}

        {/* Next Project */}
        <section className="border-t border-border/40 py-16">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <div className="text-sm text-muted-foreground mb-2">Next Project</div>
                <h3 className="text-2xl font-bold">{nextProject.title}</h3>
              </div>
              <Button size="lg" asChild className="hover-lift">
                <Link href={`/portfolio/${nextProject.id}`}>
                  View Project <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 lg:px-8 py-24">
          <Card className="max-w-3xl mx-auto text-center p-12 glass-effect border-primary/20">
            <h2 className="text-4xl font-bold mb-6">Have a Similar Challenge?</h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Let's discuss how I can help you achieve similar results for your business.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" asChild className="hover-lift">
                <Link href="/contact">
                  Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="hover-lift bg-transparent">
                <Link href="/portfolio">View More Projects</Link>
              </Button>
            </div>
          </Card>
        </section>
      </main>
      <Footer />
    </>
  )
}
