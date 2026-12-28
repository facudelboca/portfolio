"use client"

import { Card } from "@/components/ui/card"
import { User, GraduationCap, Languages, Layers, MapPin } from "lucide-react"
import { useLanguage } from "@/context/language-context"
import { Reveal, SpotlightCard, AnimatedCounter, SectionEyebrow } from "@/components/motion"

const highlightIcons = [GraduationCap, Languages, Layers, MapPin]

export function About() {
  const { language, t } = useLanguage()

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <Reveal>
          <SectionEyebrow number="01" label={t.about.eyebrow} />
          <div className="flex items-center gap-3 mb-10">
            <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
              <User className="h-6 w-6" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              {t.about.title}
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Bio Card */}
          <Reveal delay={60} className="lg:col-span-7 flex">
            <SpotlightCard className="rounded-2xl w-full flex">
              <Card className="w-full p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col justify-center transition-colors duration-300 hover:border-accent/45">
                <div className="space-y-4 relative z-20">
                  <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                    {t.about.p1}
                  </p>
                  <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                    {t.about.p2}
                  </p>
                </div>
              </Card>
            </SpotlightCard>
          </Reveal>

          {/* Quick Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
            {t.about.highlights.map((item, index) => {
              const Icon = highlightIcons[index] || Layers
              const isGpaCard = index === 0
              return (
                <Reveal key={item.label} delay={100 + index * 65} className="flex">
                  <SpotlightCard className="rounded-2xl w-full flex transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/5">
                    <Card className="group w-full p-4 sm:p-5 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col justify-between gap-3 transition-colors duration-300 hover:border-accent/50">
                      <div className="relative z-20 p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent self-start transition-colors group-hover:bg-accent group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="relative z-20">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                          {item.label}
                        </p>
                        <p className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                          {isGpaCard ? (
                            <>
                              {t.about.gpaPrefix}
                              <span className="text-accent font-mono">
                                <AnimatedCounter
                                  value={8.49}
                                  decimals={2}
                                  decimalSeparator={language === "es" ? "," : "."}
                                />
                              </span>
                              {t.about.gpaSuffix}
                            </>
                          ) : (
                            item.value
                          )}
                        </p>
                      </div>
                    </Card>
                  </SpotlightCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
