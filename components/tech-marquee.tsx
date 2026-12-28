"use client"

const STACK_ITEMS = [
  "Java",
  "Spring Boot",
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "PostgreSQL",
  "MySQL",
  "RabbitMQ",
  "WebSockets",
  "Docker",
  "Auth0",
  "Prisma ORM",
  "Firebase",
  "Tailwind CSS",
  "Vercel",
]

export function TechMarquee() {
  return (
    <div
      aria-label="Technology stack"
      className="group relative border-y border-border/60 bg-card/30 backdrop-blur-sm py-4 overflow-hidden select-none"
    >
      <div className="[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-6 pr-6" aria-hidden={dup === 1}>
              {STACK_ITEMS.map((tech) => (
                <div
                  key={`${dup}-${tech}`}
                  className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-mono text-muted-foreground/90 transition-colors hover:text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent/70" />
                  <span>{tech}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
