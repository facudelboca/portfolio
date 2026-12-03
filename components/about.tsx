"use client"

import { Card } from "@/components/ui/card"
import { User, GraduationCap, Languages, Layers, MapPin } from "lucide-react"
import { useLanguage } from "@/context/language-context"

const highlightIcons = [GraduationCap, Languages, Layers, MapPin]

export function About() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-3 mb-10">
          <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
            <User className="h-6 w-6" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            {t.about.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Bio Card */}
          <Card className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col justify-center">
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                {t.about.p1}
              </p>
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                {t.about.p2}
              </p>
            </div>
          </Card>

          {/* Quick Highlights Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
            {t.about.highlights.map((item, index) => {
              const Icon = highlightIcons[index] || Layers
              return (
                <Card
                  key={item.label}
                  className="group p-4 sm:p-5 rounded-2xl border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground flex flex-col justify-between gap-3 transition-all duration-300 hover:border-accent/50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/5"
                >
                  <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent self-start transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-foreground leading-snug">
                      {item.value}
                    </p>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
