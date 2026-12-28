"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GraduationCap, Languages as LanguagesIcon, Award, ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/context/language-context"
import { Reveal, SpotlightCard, SectionEyebrow } from "@/components/motion"

export function Education() {
  const { t } = useLanguage()

  return (
    <section id="education" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal>
          <div className="mb-12 max-w-xl">
            <SectionEyebrow number="05" label={t.education.eyebrow} />
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                {t.education.title}
              </h2>
            </div>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {t.education.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Top Row: Education + Languages */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          {/* Academic Education */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <Reveal delay={40}>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                <GraduationCap className="h-4 w-4 text-accent" />
                <span>{t.education.academicTitle}</span>
              </div>
            </Reveal>

            <div className="flex flex-col gap-4 flex-1">
              {t.education.items.map((edu, index) => (
                <Reveal key={index} delay={80 + index * 70}>
                  <SpotlightCard className="rounded-2xl">
                    <Card className="p-6 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5">
                      <div className="relative z-20 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-foreground tracking-tight">
                            {edu.degree}
                          </h3>
                          <p className="text-sm sm:text-base text-muted-foreground mt-0.5">
                            {edu.institution}
                          </p>
                        </div>
                        <span className="text-xs font-mono font-medium text-muted-foreground whitespace-nowrap bg-secondary/60 px-2.5 py-1 rounded-lg self-start border border-border/70">
                          {edu.period}
                        </span>
                      </div>

                      {edu.description && (
                        <p className="relative z-20 text-sm text-muted-foreground leading-relaxed mt-3 pt-3 border-t border-border/50">
                          {edu.description}
                        </p>
                      )}
                    </Card>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <Reveal delay={60}>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
                <LanguagesIcon className="h-4 w-4 text-accent" />
                <span>{t.languages.title}</span>
              </div>
            </Reveal>

            <div className="flex flex-col gap-4 flex-1">
              {t.languages.items.map((language, index) => (
                <Reveal key={index} delay={100 + index * 70} className="flex flex-1">
                  <SpotlightCard className="rounded-2xl w-full flex">
                    <Card className="w-full p-6 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col justify-center transition-all duration-300 hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5">
                      <div className="relative z-20 flex items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-foreground tracking-tight">
                          {language.name}
                        </h3>
                        <Badge
                          variant="outline"
                          className="text-xs border-accent/40 text-accent bg-accent/10 font-medium px-2.5 py-0.5 rounded-full"
                        >
                          {language.level}
                        </Badge>
                      </div>

                      {language.certificate && (
                        <p className="relative z-20 text-xs sm:text-sm text-muted-foreground mt-3 pt-3 border-t border-border/50">
                          {language.certificate}
                        </p>
                      )}
                    </Card>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row: Certifications */}
        <div className="flex flex-col gap-4">
          <Reveal delay={80}>
            <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground">
              <Award className="h-4 w-4 text-accent" />
              <span>{t.certifications.title}</span>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {t.certifications.items.map((cert, index) => (
              <Reveal key={index} delay={100 + index * 60} className="flex">
                <SpotlightCard className="rounded-2xl w-full flex transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/5">
                  <Card className="group w-full p-5 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col justify-between gap-4 transition-colors duration-300 hover:border-accent/50">
                    <div className="relative z-20 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-bold text-foreground tracking-tight text-pretty group-hover:text-accent transition-colors">
                          {cert.name}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                      </div>
                      <Badge
                        variant="outline"
                        className="shrink-0 bg-secondary/60 border-border/70 text-xs font-mono font-medium"
                      >
                        {cert.date}
                      </Badge>
                    </div>

                    <Button
                      variant="outline"
                      size="sm"
                      asChild
                      className="relative z-20 w-full h-9 rounded-lg bg-card/60 border-border/80 hover:border-accent hover:bg-accent hover:text-white font-medium transition-all duration-200"
                    >
                      <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer">
                        <span>{t.certifications.viewCredential}</span>
                        <ArrowUpRight className="ml-1.5 h-4 w-4" />
                      </a>
                    </Button>
                  </Card>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
