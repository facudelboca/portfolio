"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Globe } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const SECTION_IDS = ["hero", "about", "experience", "projects", "skills", "education", "contact"] as const

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState<string>("hero")
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()

  const navItems = [
    { id: "about", name: t.nav.about, href: "#about" },
    { id: "experience", name: t.nav.experience, href: "#experience" },
    { id: "projects", name: t.nav.projects, href: "#projects" },
    { id: "skills", name: t.nav.skills, href: "#skills" },
    { id: "education", name: t.nav.education, href: "#education" },
    { id: "contact", name: t.nav.contact, href: "#contact" },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      setIsScrolled(scrollY > 36)

      // Bottom of page highlights Contact
      if (window.innerHeight + scrollY >= document.documentElement.scrollHeight - 80) {
        setActiveSection("contact")
        return
      }

      const offset = 140
      let current: string = "hero"
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id)
        if (el && scrollY + offset >= el.offsetTop) {
          current = id
        }
      }
      setActiveSection(current)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/70 shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand */}
          <a
            href="#hero"
            className="group inline-flex items-center gap-2.5 text-foreground hover:text-accent transition-colors"
          >
            <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-accent/15 border border-accent/35 text-accent text-xs font-bold tracking-tight transition-colors group-hover:bg-accent group-hover:text-white">
              FD
            </span>
            <span className="font-semibold tracking-tight text-base hidden sm:inline">
              Facundo Del Boca
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? "text-accent bg-accent/12 border border-accent/25"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60 border border-transparent"
                  }`}
                >
                  {item.name}
                </a>
              )
            })}

            {/* Language Switcher Desktop */}
            <div className="ml-3 flex items-center gap-1 bg-card/80 p-1 rounded-lg border border-border/70">
              <Globe className="h-3.5 w-3.5 text-muted-foreground ml-1.5 mr-0.5" />
              <button
                onClick={() => setLanguage("es")}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  language === "es"
                    ? "bg-accent text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-label="Cambiar idioma a Español"
              >
                ES
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  language === "en"
                    ? "bg-accent text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                aria-label="Switch language to English"
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center gap-2">
            <div className="flex items-center gap-1 bg-card/80 p-1 rounded-lg border border-border/70">
              <button
                onClick={() => setLanguage("es")}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  language === "es" ? "bg-accent text-white" : "text-muted-foreground"
                }`}
              >
                ES
              </button>
              <button
                onClick={() => setLanguage("en")}
                className={`px-2 py-0.5 text-xs font-semibold rounded-md transition-all cursor-pointer ${
                  language === "en" ? "bg-accent text-white" : "text-muted-foreground"
                }`}
              >
                EN
              </button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="text-foreground hover:text-accent hover:bg-muted"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <>
            <div
              className="fixed inset-0 bg-background/80 backdrop-blur-sm -z-10"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            <div className="md:hidden absolute top-full left-0 right-0 bg-background/95 backdrop-blur-xl border-b border-border/80 shadow-xl">
              <div className="container mx-auto px-4 py-4">
                <div className="flex flex-col gap-1">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        className={`px-3.5 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                          isActive
                            ? "text-accent bg-accent/12 border border-accent/25"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/70"
                        }`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.name}
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </nav>
  )
}
