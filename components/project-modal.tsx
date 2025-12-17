"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import type { Project } from "@/lib/projects"
import { X, Monitor, Smartphone } from "lucide-react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"

interface ProjectModalProps {
  project: Project | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  const router = useRouter()

  if (!project) return null

  const hasWeb = project.type === "web" || project.type === "both"
  const hasMobile = project.type === "mobile" || project.type === "both"

  const handlePlatformClick = (platform: "web" | "mobile") => {
    onOpenChange(false)
    router.push(`/portfolio/${project.id}?platform=${platform}`)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-background/95 backdrop-blur-xl border-accent/20">
        <DialogHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <DialogTitle className="text-3xl font-bold mb-2">{project.title}</DialogTitle>
              <p className="text-sm text-accent">{project.industry}</p>
            </div>
            <Button variant="ghost" size="icon" onClick={() => onOpenChange(false)} className="shrink-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold mb-3 gradient-text">Choose Platform</h3>
            <p className="text-muted-foreground">Select which platform you'd like to explore</p>
          </div>

          <div className="grid gap-6">
            {/* Web Platform Option */}
            {hasWeb && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card
                  onClick={() => handlePlatformClick("web")}
                  className="p-8 glass-effect hover-lift cursor-pointer border-primary/20 hover:border-primary/40 transition-all group"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Monitor className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                        Web Application
                      </h4>
                      <p className="text-muted-foreground">
                        Explore the web platform implementation, technologies, and features
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}

            {/* Mobile Platform Option */}
            {hasMobile && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Card
                  onClick={() => handlePlatformClick("mobile")}
                  className="p-8 glass-effect hover-lift cursor-pointer border-accent/20 hover:border-accent/40 transition-all group"
                >
                  <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-accent to-[oklch(0.75_0.3_330)] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                      <Smartphone className="w-10 h-10 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-2xl font-bold mb-2 group-hover:text-accent transition-colors">
                        Mobile Application
                      </h4>
                      <p className="text-muted-foreground">
                        Discover the mobile app features, technologies, and user experience
                      </p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Show single platform automatically if only one exists */}
          {!hasWeb && hasMobile && (
            <p className="text-center text-sm text-muted-foreground mt-4">This project is mobile-only</p>
          )}
          {hasWeb && !hasMobile && (
            <p className="text-center text-sm text-muted-foreground mt-4">This project is web-only</p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
