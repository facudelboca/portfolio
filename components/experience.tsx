"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase } from "lucide-react"
import { useLanguage } from "@/context/language-context"
import { Reveal, SpotlightCard, SectionEyebrow } from "@/components/motion"

export function Experience() {
  const { t } = useLanguage()

  return (
    <section id="experience" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-5xl">
        <Reveal>
          <SectionEyebrow number="02" label={t.experience.eyebrow} />
          <div className="flex items-center gap-3 mb-12">
            <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
              <Briefcase className="h-6 w-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              {t.experience.title}
            </h2>
          </div>
        </Reveal>

        <div className="relative border-l border-border/80 ml-3 md:ml-5 pl-6 md:pl-10 space-y-8">
          {t.experience.items.map((exp, index) => (
            <Reveal key={index} delay={index * 90}>
              <div className="relative group">
                {/* Timeline marker */}
                <div className="absolute -left-[25px] md:-left-[41px] -translate-x-1/2 top-6 p-2 rounded-full bg-card border border-border/80 group-hover:border-accent group-hover:bg-accent/10 group-hover:shadow-[0_0_16px_hsl(var(--accent)/0.35)] text-muted-foreground group-hover:text-accent transition-all duration-300 shadow-sm z-10">
                  <Briefcase className="h-3.5 w-3.5" />
                </div>

                {/* Card */}
                <SpotlightCard className="rounded-2xl">
                  <Card className="p-6 sm:p-7 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground transition-all duration-300 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5">
                    <div className="relative z-20 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-foreground tracking-tight group-hover:text-accent transition-colors duration-200">
                          {exp.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <p className="text-base sm:text-lg font-medium text-muted-foreground">
                            {exp.company}
                          </p>
                          {exp.roleType && (
                            <Badge
                              variant="outline"
                              className="text-xs border-accent/40 text-accent bg-accent/10 font-medium px-2.5 py-0.5 rounded-full"
                            >
                              {exp.roleType}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-mono font-medium text-muted-foreground whitespace-nowrap bg-secondary/60 px-3 py-1 rounded-lg self-start sm:self-auto border border-border/70">
                        {exp.period}
                      </span>
                    </div>

                    <ul className="relative z-20 space-y-2 text-muted-foreground text-sm sm:text-[15px] leading-relaxed mb-5">
                      {exp.description.map((desc, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent/80 shrink-0" />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="relative z-20 flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-secondary/50 border border-border/60 text-foreground/85 transition-colors hover:border-accent/50 hover:text-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
