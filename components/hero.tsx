"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, FileDown, ArrowDownRight } from "lucide-react"
import posthog from "posthog-js"
import { useLanguage } from "@/context/language-context"
import { Reveal } from "@/components/motion"

export function Hero() {
  const { t } = useLanguage()
  const roles = t.hero.rotatingRoles
  const [roleIndex, setRoleIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timeoutId: ReturnType<typeof setTimeout>
    const interval = setInterval(() => {
      setIsVisible(false)
      timeoutId = setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % roles.length)
        setIsVisible(true)
      }, 260)
    }, 3200)

    return () => {
      clearInterval(interval)
      clearTimeout(timeoutId)
    }
  }, [roles.length])

  const currentRotatingRole = roles[roleIndex % roles.length]

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-24 pb-16 md:pt-28 overflow-hidden"
    >
      {/* Subtle ambient background grid & radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.45)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,#000_35%,transparent_100%)] opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-accent/14 blur-[130px]"
      />

      <div className="container relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-center lg:text-left">
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start order-2 lg:order-1">
            <Reveal delay={40} y={14}>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-3 tracking-tight leading-[1.08]">
                {t.hero.greeting}
              </h1>
            </Reveal>

            <Reveal delay={120} y={14}>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center lg:justify-start gap-x-2.5 gap-y-1 mb-5">
                <span className="text-xl sm:text-2xl lg:text-[26px] font-semibold tracking-tight bg-gradient-to-r from-accent via-sky-300 to-accent bg-clip-text text-transparent">
                  {t.hero.role}
                </span>
                <span className="hidden sm:inline text-border text-xl select-none">/</span>
                <span className="inline-flex items-center font-mono text-sm sm:text-base lg:text-lg text-foreground/85 min-h-[1.75rem]">
                  <span
                    className={`transition-all duration-300 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1.5"
                    }`}
                  >
                    {currentRotatingRole}
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-[2px] h-4 sm:h-5 ml-1 bg-accent animate-blink"
                  />
                </span>
              </div>
            </Reveal>

            <Reveal delay={200} y={14}>
              <p className="text-base sm:text-xl text-muted-foreground font-normal max-w-2xl mb-8 leading-relaxed">
                {t.hero.bio}
              </p>
            </Reveal>

            {/* Action Buttons */}
            <Reveal delay={280} y={14} className="w-full">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-8 w-full">
                <Button
                  size="lg"
                  className="rounded-xl bg-accent hover:bg-accent/90 text-white font-semibold px-5 sm:px-7 py-5 sm:py-6 text-sm sm:text-base shadow-lg shadow-accent/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-accent/35"
                  asChild
                >
                  <a
                    href="#projects"
                    onClick={() => posthog.capture("hero_cta_clicked", { target: "projects" })}
                  >
                    {t.hero.viewProjects}
                    <ArrowDownRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl border border-accent/40 bg-accent/10 hover:bg-accent hover:border-accent text-accent hover:text-white font-semibold px-5 sm:px-7 py-5 sm:py-6 text-sm sm:text-base transition-all duration-200 hover:-translate-y-0.5"
                  asChild
                >
                  <a
                    href={t.hero.cvUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => posthog.capture("cv_download", { location: "hero", file: t.hero.cvUrl })}
                    title={t.hero.cvTitle}
                  >
                    <FileDown className="mr-2 h-4 w-4" />
                    {t.hero.downloadCv}
                  </a>
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  className="rounded-xl border border-border/80 hover:border-accent hover:bg-card text-foreground hover:text-accent font-semibold px-5 sm:px-6 py-5 sm:py-6 text-sm sm:text-base bg-card/50 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
                  asChild
                >
                  <a
                    href="#contact"
                    onClick={() => posthog.capture("hero_cta_clicked", { target: "contact" })}
                  >
                    {t.hero.contactMe}
                  </a>
                </Button>
              </div>
            </Reveal>

            {/* Social Links */}
            <Reveal delay={340} y={12}>
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 rounded-xl border border-border/70 bg-card/70 backdrop-blur-sm text-muted-foreground hover:text-white hover:bg-accent hover:border-accent transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                  asChild
                >
                  <a
                    href="https://github.com/facudelboca"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => posthog.capture("social_link_clicked", { platform: "github", location: "hero" })}
                    title="GitHub"
                  >
                    <Github className="h-5 w-5" />
                    <span className="sr-only">GitHub</span>
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 rounded-xl border border-border/70 bg-card/70 backdrop-blur-sm text-muted-foreground hover:text-white hover:bg-accent hover:border-accent transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                  asChild
                >
                  <a
                    href="https://www.linkedin.com/in/facundodelboca"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => posthog.capture("social_link_clicked", { platform: "linkedin", location: "hero" })}
                    title="LinkedIn"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-11 w-11 rounded-xl border border-border/70 bg-card/70 backdrop-blur-sm text-muted-foreground hover:text-white hover:bg-accent hover:border-accent transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                  asChild
                >
                  <a
                    href="mailto:facundodelboca@gmail.com"
                    onClick={() => posthog.capture("social_link_clicked", { platform: "email", location: "hero" })}
                    title="Email"
                  >
                    <Mail className="h-5 w-5" />
                    <span className="sr-only">Email</span>
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Profile Photo with gentle float */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <Reveal delay={160} y={16}>
              <div className="relative group animate-float-y">
                <div className="absolute -inset-2.5 rounded-full bg-gradient-to-tr from-accent/45 via-sky-400/20 to-primary/25 opacity-60 blur-2xl group-hover:opacity-85 transition duration-700" />
                <div className="relative p-1.5 rounded-full bg-gradient-to-tr from-accent/60 via-border/60 to-sky-400/30 shadow-2xl">
                  <img
                    src="/Foto.jpg"
                    alt="Facundo Del Boca"
                    className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover bg-card transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
