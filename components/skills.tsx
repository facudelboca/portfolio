"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code2, Server, Layout, Cloud } from "lucide-react"
import { useLanguage } from "@/context/language-context"
import { Reveal, SpotlightCard, SectionEyebrow } from "@/components/motion"

const categoryIcons = [Server, Layout, Cloud]

export function Skills() {
  const { t } = useLanguage()

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-6xl">
        <Reveal>
          <div className="mb-12 max-w-xl">
            <SectionEyebrow number="04" label={t.skills.eyebrow} />
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                <Code2 className="h-6 w-6" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                {t.skills.title}
              </h2>
            </div>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              {t.skills.subtitle}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {t.skills.categories.map((category, index) => {
            const Icon = categoryIcons[index] || Code2
            return (
              <Reveal key={index} delay={index * 90} className="flex">
                <SpotlightCard className="rounded-2xl w-full flex transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/5">
                  <Card className="group w-full p-6 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col gap-5 transition-colors duration-300 hover:border-accent/50">
                    <div className="relative z-20 flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-bold text-foreground tracking-tight">
                        {category.category}
                      </h3>
                    </div>
                    <div className="relative z-20 flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-xs sm:text-sm font-medium py-1 px-2.5 rounded-md bg-secondary/50 border border-border/60 text-foreground/90 transition-all duration-200 hover:bg-accent hover:border-accent hover:text-white cursor-default"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </SpotlightCard>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
