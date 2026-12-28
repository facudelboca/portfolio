"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Copy, Check, MapPin, ArrowUpRight, Send } from "lucide-react"
import { useLanguage } from "@/context/language-context"
import { Reveal, SpotlightCard, SectionEyebrow } from "@/components/motion"

export function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)
  const email = "facundodelboca@gmail.com"

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center mb-12">
            <SectionEyebrow number="06" label={t.contact.eyebrow} centered />
            <div className="inline-flex items-center justify-center p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent mb-4">
              <Mail className="h-6 w-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight mb-3">
              {t.contact.title}
            </h2>
            <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
              {t.contact.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Social & Location Card */}
          <Reveal delay={60} className="flex">
            <SpotlightCard className="rounded-2xl w-full flex">
              <Card className="w-full p-6 sm:p-8 rounded-2xl flex flex-col justify-center border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground gap-6 transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5">
                <h3 className="relative z-20 text-xl font-bold text-foreground tracking-tight">
                  {t.contact.socialCardTitle}
                </h3>

                <div className="relative z-20 space-y-4">
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {t.contact.locationLabel}
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground">
                        {t.contact.locationValue}
                      </p>
                    </div>
                  </div>

                  <a
                    href="https://linkedin.com/in/facundodelboca"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-2 -mx-2 rounded-xl transition-colors hover:bg-muted/40"
                  >
                    <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Linkedin className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        LinkedIn
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-accent transition-colors flex items-center gap-1 truncate">
                        linkedin.com/in/facundodelboca
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </p>
                    </div>
                  </a>

                  <a
                    href="https://github.com/facudelboca"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 p-2 -mx-2 rounded-xl transition-colors hover:bg-muted/40"
                  >
                    <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                      <Github className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        GitHub
                      </p>
                      <p className="text-sm sm:text-base font-medium text-foreground group-hover:text-accent transition-colors flex items-center gap-1 truncate">
                        github.com/facudelboca
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </p>
                    </div>
                  </a>
                </div>
              </Card>
            </SpotlightCard>
          </Reveal>

          {/* Direct Email Card */}
          <Reveal delay={140} className="flex">
            <SpotlightCard className="rounded-2xl w-full flex">
              <Card className="w-full p-6 sm:p-8 rounded-2xl flex flex-col justify-center items-center text-center border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground gap-5 transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5">
                <div className="relative z-20 p-4 rounded-2xl bg-accent/10 border border-accent/20 text-accent">
                  <Mail className="h-8 w-8" />
                </div>

                <div className="relative z-20">
                  <h3 className="text-xl font-bold text-foreground tracking-tight mb-2">
                    {t.contact.emailCardTitle}
                  </h3>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                    {t.contact.emailCardSubtitle}
                  </p>
                </div>

                <div className="relative z-20 w-full flex flex-col sm:flex-row items-stretch gap-2 bg-secondary/50 p-2 rounded-xl border border-border/70">
                  <div className="flex-1 flex items-center justify-center sm:justify-start px-3 py-2 text-sm font-mono text-foreground select-all truncate">
                    {email}
                  </div>
                  <Button
                    onClick={copyToClipboard}
                    className="rounded-lg font-semibold transition-all duration-200 cursor-pointer bg-accent hover:bg-accent/90 text-white shadow-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-1.5 h-4 w-4" />
                        {t.contact.copied}
                      </>
                    ) : (
                      <>
                        <Copy className="mr-1.5 h-4 w-4" />
                        {t.contact.copy}
                      </>
                    )}
                  </Button>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="relative z-20 w-full h-10 rounded-xl bg-card/60 border-border/80 hover:border-accent hover:bg-accent hover:text-white font-medium transition-all duration-200"
                >
                  <a href={`mailto:${email}`}>
                    <Send className="mr-2 h-4 w-4" />
                    {t.contact.sendEmail}
                  </a>
                </Button>
              </Card>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
