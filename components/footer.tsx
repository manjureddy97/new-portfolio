import Link from "next/link"
import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-primary/20 bg-gradient-to-b from-background to-background/80 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 -z-10" />

      <div className="container mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold gradient-text">Manju Reddy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Building exceptional digital experiences with 8+ years of proven engineering excellence.
            </p>
            {/* <div className="flex items-center gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all hover:scale-110"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-accent/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-primary/10 hover:bg-primary hover:text-primary-foreground flex items-center justify-center transition-all hover:scale-110"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="mailto:contact@example.com"
                className="w-10 h-10 rounded-full bg-accent/10 hover:bg-accent hover:text-accent-foreground flex items-center justify-center transition-all hover:scale-110"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div> */}
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-primary">Navigation</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {["Home", "About", "Services", "Portfolio", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase() === "home" ? "" : item.toLowerCase()}`}
                    className="hover:text-primary transition-colors hover:translate-x-1 inline-block"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-accent">Services</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {["Web Development", "Mobile Apps", "Cloud Architecture", "API Development", "Technical Consulting"].map(
                (service) => (
                  <li key={service} className="hover:text-accent transition-colors">
                    {service}
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-primary">Get In Touch</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Ready to start your next project? Let's create something amazing together.
            </p>
            <Link
              href="/contact"
              className="inline-block px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
            >
              Contact Me
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/20 text-center">
          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
            © {new Date().getFullYear()} Manju Reddy. Crafted with <Heart className="w-4 h-4 text-primary fill-primary" /> and
            code.
          </p>
        </div>
      </div>
    </footer>
  )
}
