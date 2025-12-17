"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Code2, Gauge, Shield, Users, Sparkles, Rocket, Zap } from "lucide-react"
import { motion } from "framer-motion"

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

export default function HomePage() {
  return (
    <>
      <AnimatedBackground />
      <Header />
      <main className="min-h-screen pt-16">
        {/* Hero Section */}
        <section className="container mx-auto px-6 lg:px-8 py-32 lg:py-40 relative overflow-hidden">
          <div className="absolute top-32 right-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] animate-float" />
          <div
            className="absolute bottom-20 left-10 w-[400px] h-[400px] bg-accent/15 rounded-full blur-[90px] animate-float"
            style={{ animationDelay: "3s", animationDuration: "8s" }}
          />

          <div className="max-w-6xl mx-auto relative z-10">
            <motion.div
              {...fadeInUp}
              className="inline-flex items-center gap-2 mb-8 px-6 py-3 rounded-full glass-effect text-sm font-medium"
            >
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="gradient-text font-semibold text-base">8+ Years of Excellence</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 text-balance leading-[1.1]"
            >
              Hi, I'm <span className="gradient-text">Manju Reedy</span>
              <br />
              <span className="text-muted-foreground text-4xl lg:text-5xl xl:text-6xl font-normal mt-4 block">
                Crafting Beautiful Digital Experiences
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-xl lg:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl"
            >
              Senior Software Engineer specializing in building elegant, scalable solutions with cutting-edge
              technologies. Transforming complex challenges into seamless user experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-5"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-lg px-10 py-7 rounded-full group shadow-xl hover-lift"
                asChild
              >
                <Link href="/portfolio">
                  View My Work
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-10 py-7 rounded-full border-2 border-primary/30 glass-effect hover:border-primary/50 hover-lift bg-transparent"
                asChild
              >
                <Link href="/contact">
                  <Rocket className="mr-2 h-5 w-5" />
                  Let's Connect
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <motion.section
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="container mx-auto px-6 lg:px-8 py-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "8+", label: "Years Experience", icon: Zap, gradient: "from-primary to-accent" },
              { value: "50+", label: "Projects Delivered", icon: Rocket, gradient: "from-accent to-primary" },
              {
                value: "15+",
                label: "Industries Served",
                icon: Users,
                gradient: "from-primary to-[oklch(0.75_0.3_330)]",
              },
              {
                value: "98%",
                label: "Client Satisfaction",
                icon: CheckCircle2,
                gradient: "from-[oklch(0.68_0.2_160)] to-accent",
              },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="p-8 text-center glass-effect hover-lift cursor-pointer border-primary/10 group">
                  <div
                    className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-5xl font-bold mb-3 gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground font-medium">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* About Section */}
        <section className="container mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">About Me</h2>
            </div>

            <h2 className="text-5xl lg:text-6xl font-bold mb-10 leading-tight">
              Transforming Ideas Into <span className="gradient-text">Reality</span>
            </h2>

            <div className="space-y-7 text-xl text-muted-foreground leading-relaxed">
              <p>
                Over the past <span className="text-foreground font-semibold">8 years</span>, I've collaborated with
                innovative startups, enterprises, and businesses worldwide to architect and build exceptional digital
                products. My approach combines technical excellence with creative problem-solving.
              </p>
              <p>
                I believe great software goes beyond clean code—it's about crafting{" "}
                <span className="text-primary font-semibold">memorable experiences</span> that users love, achieving
                measurable business results, and building systems that stand the test of time.
              </p>
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-12 inline-block">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary/40 glass-effect hover:bg-primary/10 hover:border-primary text-lg px-10 py-7 rounded-full hover-lift bg-transparent"
                asChild
              >
                <Link href="/about">
                  Discover My Journey <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </section>

        {/* Core Values */}
        <section className="py-32 lg:py-40 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-accent/5" />

          <div className="container mx-auto px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="text-center mb-20"
            >
              <div className="flex items-center justify-center gap-3 mb-8">
                <div className="h-1 w-16 bg-gradient-to-r from-primary to-accent rounded-full" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">My Philosophy</h2>
                <div className="h-1 w-16 bg-gradient-to-l from-primary to-accent rounded-full" />
              </div>
              <h2 className="text-5xl lg:text-6xl font-bold">
                Engineering <span className="gradient-text">Principles</span>
              </h2>
            </motion.div>

            <motion.div
              initial="initial"
              whileInView="animate"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {[
                {
                  icon: Shield,
                  title: "Reliability First",
                  desc: "Building robust systems that work flawlessly under real-world conditions with comprehensive error handling.",
                  gradient: "from-primary to-accent",
                },
                {
                  icon: Gauge,
                  title: "Performance Optimized",
                  desc: "Crafting lightning-fast experiences through intelligent optimization and efficient architecture design.",
                  gradient: "from-accent to-primary",
                },
                {
                  icon: Code2,
                  title: "Clean Architecture",
                  desc: "Writing maintainable, scalable code that teams can understand and extend for years to come.",
                  gradient: "from-[oklch(0.75_0.3_330)] to-primary",
                },
                {
                  icon: Users,
                  title: "User-Centric Design",
                  desc: "Creating intuitive, accessible experiences that solve real problems and delight every interaction.",
                  gradient: "from-[oklch(0.68_0.2_160)] to-accent",
                },
                {
                  icon: CheckCircle2,
                  title: "Business Outcomes",
                  desc: "Aligning technical decisions with business goals for measurable impact and sustainable growth.",
                  gradient: "from-[oklch(0.68_0.2_160)] to-primary",
                },
                {
                  icon: Sparkles,
                  title: "Innovation Driven",
                  desc: "Leveraging cutting-edge technologies and creative solutions to build tomorrow's products today.",
                  gradient: "from-primary to-[oklch(0.75_0.3_330)]",
                },
              ].map((value, index) => (
                <motion.div key={index} variants={fadeInUp}>
                  <Card className="p-10 glass-effect hover-lift cursor-pointer border-primary/10 group h-full">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${value.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                    >
                      <value.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-lg">{value.desc}</p>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-6 lg:px-8 py-32 lg:py-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="max-w-5xl mx-auto text-center relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20 blur-[100px] -z-10 animate-glow" />

            <Card className="p-16 lg:p-20 glass-effect border-2 border-primary/20">
              <Sparkles className="w-20 h-20 mx-auto mb-8 text-primary animate-glow" />
              <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
                Ready to Build Something <span className="gradient-text">Extraordinary</span>?
              </h2>
              <p className="text-xl lg:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-3xl mx-auto">
                Let's collaborate to architect, build, and scale your next breakthrough digital product. From concept to
                deployment, I'll bring your vision to life with elegance and precision.
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-xl px-12 py-8 rounded-full shadow-2xl"
                    asChild
                  >
                    <Link href="/contact">
                      <Rocket className="mr-2 h-6 w-6" />
                      Start Your Project
                    </Link>
                  </Button>
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-xl px-12 py-8 rounded-full border-2 border-primary/30 glass-effect hover:border-primary/50 bg-transparent"
                    asChild
                  >
                    <Link href="/portfolio">Explore Portfolio</Link>
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </section>
      </main>
      <Footer />
    </>
  )
}
