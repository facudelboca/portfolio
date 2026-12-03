"use client"

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"
import { useLanguage } from "@/context/language-context"

export function Footer() {
  const { t } = useLanguage()
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border/60 bg-card/40 backdrop-blur-sm">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 text-center sm:text-left text-sm text-muted-foreground">
            <span className="inline-flex items-center justify-center h-7 w-7 rounded-lg bg-accent/15 border border-accent/30 text-accent text-xs font-bold shrink-0">
              FD
            </span>
            <span>
              © {year} Facundo Del Boca. {t.footer.rights}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/facudelboca"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg text-muted-foreground hover:text-accent hover:bg-muted/60 transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/facundodelboca"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg text-muted-foreground hover:text-accent hover:bg-muted/60 transition-colors"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="mailto:facundodelboca@gmail.com"
              aria-label="Email"
              className="p-2 rounded-lg text-muted-foreground hover:text-accent hover:bg-muted/60 transition-colors"
            >
              <Mail className="h-4 w-4" />
            </a>

            <div className="h-4 w-px bg-border/80 mx-1" />

            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
