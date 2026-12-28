"use client"

import { useState, useEffect, useMemo, useRef, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Github,
  ArrowUpRight,
  FolderGit2,
  X,
  ChevronLeft,
  ChevronRight,
  Images,
  Briefcase,
  GraduationCap,
  Code2,
  ShieldCheck,
  Server,
  Database,
  Layers,
  Radio,
} from "lucide-react"
import posthog from "posthog-js"
import { useLanguage } from "@/context/language-context"
import { GalleryItem, ProjectType } from "@/lib/translations"
import { Reveal, SpotlightCard, SectionEyebrow } from "@/components/motion"

type FilterType = "all" | ProjectType
type IaewNodeId = "auth0" | "api" | "postgres" | "rabbit" | "ws"

const IAEW_NODE_DETAILS: Record<IaewNodeId, { es: string; en: string }> = {
  auth0: {
    es: "Auth0 · JWT RS256, verificación JWKS y scopes granulares",
    en: "Auth0 · RS256 JWT, JWKS verification & granular scopes",
  },
  api: {
    es: "Turnos API · Express, Idempotency-Key y X-Correlation-ID",
    en: "Turnos API · Express, Idempotency-Key & X-Correlation-ID",
  },
  postgres: {
    es: "PostgreSQL · Transacciones ACID con SELECT ... FOR UPDATE",
    en: "PostgreSQL · ACID transactions with SELECT ... FOR UPDATE",
  },
  rabbit: {
    es: "RabbitMQ · Patrón Transactional Outbox, reintentos y DLQ",
    en: "RabbitMQ · Transactional Outbox pattern, retries & DLQ",
  },
  ws: {
    es: "WebSockets · Push en vivo de agendas sin polling",
    en: "WebSockets · Real-time live schedule updates without polling",
  },
}

function IaewArchitecturePreview({
  language,
  hint,
}: {
  language: "es" | "en"
  hint: string
}) {
  const [activeNode, setActiveNode] = useState<IaewNodeId | null>(null)

  const handleSelect = (e: React.MouseEvent, id: IaewNodeId) => {
    e.stopPropagation()
    setActiveNode((prev) => (prev === id ? null : id))
  }

  const nodeClass = (id: IaewNodeId, base: string, active: string) =>
    `${base} cursor-pointer transition-all duration-200 ${
      activeNode === id ? active : "hover:border-accent/60 hover:bg-card"
    }`

  return (
    <div
      className="relative w-full h-full bg-[#090d16] overflow-hidden flex flex-col justify-between px-3.5 py-3.5 sm:p-5 select-none"
      onMouseLeave={() => setActiveNode(null)}
    >
      {/* Subtle architectural dot grid & accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(hsl(var(--border)/0.45)_1px,transparent_1px)] [background-size:18px_18px] opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-36 rounded-full bg-accent/15 blur-3xl"
      />

      {/* Top micro header */}
      <div className="relative z-10 flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono text-muted-foreground pr-24">
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span className="text-foreground/85 font-semibold truncate">tpi-iaew-turnos</span>
        <span className="text-muted-foreground/60">·</span>
        <span className="shrink-0">v1.0.0</span>
      </div>

      {/* Interactive Animated Architecture Flow Diagram */}
      <div className="relative z-20 grid grid-cols-11 items-center gap-1 sm:gap-2 my-auto pt-4 pb-2 sm:py-2">
        {/* Left: Auth0 */}
        <button
          type="button"
          onMouseEnter={() => setActiveNode("auth0")}
          onClick={(e) => handleSelect(e, "auth0")}
          className={nodeClass(
            "auth0",
            "col-span-3 text-left rounded-xl border border-border/70 bg-card/90 p-2 sm:p-2.5 shadow-md",
            "border-accent ring-1 ring-accent/40 bg-accent/15 scale-[1.03]"
          )}
        >
          <div className="flex items-center gap-1 sm:gap-1.5 text-accent mb-1">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[10px] sm:text-xs font-semibold text-foreground truncate">Auth0</span>
          </div>
          <p className="text-[9px] sm:text-[10px] font-mono text-muted-foreground leading-tight">
            OAuth2 · RS256
          </p>
        </button>

        {/* Animated Pipeline Connector 1 */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-border/60">
            <span className="absolute top-0 h-full w-5 rounded-full bg-gradient-to-r from-transparent via-accent to-sky-300 animate-pipeline-flow" />
          </div>
        </div>

        {/* Center: Core API */}
        <button
          type="button"
          onMouseEnter={() => setActiveNode("api")}
          onClick={(e) => handleSelect(e, "api")}
          className={nodeClass(
            "api",
            "col-span-3 text-left rounded-xl border border-accent/60 bg-accent/12 p-2 sm:p-2.5 shadow-lg shadow-accent/10",
            "border-sky-400 ring-1 ring-sky-400/50 bg-accent/25 scale-[1.03]"
          )}
        >
          <div className="flex items-center gap-1 sm:gap-1.5 text-accent mb-1">
            <Server className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[10px] sm:text-xs font-bold text-foreground truncate">Turnos API</span>
          </div>
          <p className="text-[9px] sm:text-[10px] font-mono text-accent/90 leading-tight">
            ACID · Lock
          </p>
        </button>

        {/* Animated Pipeline Connector 2 (staggered) */}
        <div className="col-span-1 flex items-center justify-center">
          <div className="relative h-[2px] w-full overflow-hidden rounded-full bg-border/60">
            <span
              style={{ animationDelay: "1.1s" }}
              className="absolute top-0 h-full w-5 rounded-full bg-gradient-to-r from-transparent via-emerald-400 to-sky-300 animate-pipeline-flow"
            />
          </div>
        </div>

        {/* Right: Data & Async Stack */}
        <div className="col-span-3 flex flex-col gap-1.5">
          <button
            type="button"
            onMouseEnter={() => setActiveNode("postgres")}
            onClick={(e) => handleSelect(e, "postgres")}
            className={nodeClass(
              "postgres",
              "rounded-lg border border-border/70 bg-card/90 px-1.5 sm:px-2 py-1.5 flex items-center gap-1 sm:gap-1.5 text-left",
              "border-accent ring-1 ring-accent/40 bg-accent/15 scale-[1.03]"
            )}
          >
            <Database className="h-3 w-3 text-accent shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-mono text-foreground/90 truncate">
              PostgreSQL
            </span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveNode("rabbit")}
            onClick={(e) => handleSelect(e, "rabbit")}
            className={nodeClass(
              "rabbit",
              "rounded-lg border border-border/70 bg-card/90 px-1.5 sm:px-2 py-1.5 flex items-center gap-1 sm:gap-1.5 text-left",
              "border-emerald-400 ring-1 ring-emerald-400/40 bg-emerald-500/15 scale-[1.03]"
            )}
          >
            <Layers className="h-3 w-3 text-emerald-400 shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-mono text-foreground/90 truncate">
              RabbitMQ
            </span>
          </button>

          <button
            type="button"
            onMouseEnter={() => setActiveNode("ws")}
            onClick={(e) => handleSelect(e, "ws")}
            className={nodeClass(
              "ws",
              "rounded-lg border border-border/70 bg-card/90 px-1.5 sm:px-2 py-1.5 flex items-center gap-1 sm:gap-1.5 text-left",
              "border-sky-400 ring-1 ring-sky-400/40 bg-sky-500/15 scale-[1.03]"
            )}
          >
            <Radio className="h-3 w-3 text-sky-400 shrink-0" />
            <span className="text-[9px] sm:text-[10px] font-mono text-foreground/90 truncate">
              WebSockets
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Interactive Telemetry Strip */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-[9px] sm:text-[10px] font-mono border-t border-border/40 pt-2 min-h-[24px]">
        {activeNode ? (
          <span className="text-accent font-medium truncate animate-fade-in">
            {IAEW_NODE_DETAILS[activeNode][language]}
          </span>
        ) : (
          <>
            <span className="text-muted-foreground/90 truncate">{hint}</span>
            <span className="hidden sm:inline text-muted-foreground/70 shrink-0">
              Docker · OpenAPI · Outbox
            </span>
          </>
        )}
      </div>
    </div>
  )
}

export function Projects() {
  const { language, t } = useLanguage()
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [selectedGallery, setSelectedGallery] = useState<GalleryItem[] | null>(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [projectTitle, setProjectTitle] = useState("")
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  // Sliding pill measurement
  const tabRefs = useRef<Partial<Record<FilterType, HTMLButtonElement | null>>>({})
  const [pillStyle, setPillStyle] = useState<{
    left: number
    top: number
    width: number
    height: number
    ready: boolean
  }>({ left: 0, top: 0, width: 0, height: 0, ready: false })

  const updatePillPosition = useCallback(() => {
    const activeBtn = tabRefs.current[activeFilter]
    if (!activeBtn) return
    setPillStyle({
      left: activeBtn.offsetLeft,
      top: activeBtn.offsetTop,
      width: activeBtn.offsetWidth,
      height: activeBtn.offsetHeight,
      ready: true,
    })
  }, [activeFilter])

  useEffect(() => {
    updatePillPosition()
    window.addEventListener("resize", updatePillPosition)
    return () => window.removeEventListener("resize", updatePillPosition)
  }, [updatePillPosition, language])

  const counts = useMemo(() => {
    const items = t.projects.items
    return {
      all: items.length,
      professional: items.filter((p) => p.type === "professional").length,
      academic: items.filter((p) => p.type === "academic").length,
      personal: items.filter((p) => p.type === "personal").length,
    }
  }, [t.projects.items])

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return t.projects.items
    return t.projects.items.filter((project) => project.type === activeFilter)
  }, [t.projects.items, activeFilter])

  const filters: { id: FilterType; label: string; count: number }[] = [
    { id: "all", label: t.projects.filterAll, count: counts.all },
    { id: "professional", label: t.projects.filterProfessional, count: counts.professional },
    { id: "academic", label: t.projects.filterAcademic, count: counts.academic },
    { id: "personal", label: t.projects.filterPersonal, count: counts.personal },
  ]

  const handleFilterChange = (filter: FilterType) => {
    setActiveFilter(filter)
    posthog.capture("project_filter_changed", { filter })
  }

  const openGallery = (gallery: GalleryItem[], title: string) => {
    setSelectedGallery(gallery)
    setCurrentIndex(0)
    setProjectTitle(title)
    posthog.capture("gallery_opened", { project: title })
  }

  const closeGallery = () => {
    setSelectedGallery(null)
  }

  const nextImage = () => {
    if (!selectedGallery) return
    setCurrentIndex((prev) => (prev + 1) % selectedGallery.length)
  }

  const prevImage = () => {
    if (!selectedGallery) return
    setCurrentIndex((prev) => (prev - 1 + selectedGallery.length) % selectedGallery.length)
  }

  const handleImageError = (src: string) => {
    setFailedImages((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
  }

  useEffect(() => {
    if (!selectedGallery) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % selectedGallery.length)
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + selectedGallery.length) % selectedGallery.length)
      } else if (e.key === "Escape") {
        setSelectedGallery(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedGallery])

  const getTypeMeta = (type: ProjectType) => {
    switch (type) {
      case "professional":
        return {
          label: t.projects.realClient,
          icon: Briefcase,
          badgeClass: "bg-accent/90 border-accent/40 text-white",
          accentDot: "bg-accent",
        }
      case "academic":
        return {
          label: t.projects.academicProject,
          icon: GraduationCap,
          badgeClass: "bg-emerald-600/90 border-emerald-400/40 text-white",
          accentDot: "bg-emerald-400",
        }
      case "personal":
        return {
          label: t.projects.personalProject,
          icon: Code2,
          badgeClass: "bg-zinc-900/85 border-white/15 text-zinc-100",
          accentDot: "bg-zinc-400",
        }
    }
  }

  return (
    <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 bg-muted/30 overflow-hidden">
      {/* Subtle ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[320px] bg-accent/8 blur-[120px] rounded-full"
      />

      <div className="container relative mx-auto max-w-6xl">
        {/* Header + Sliding Category Filters */}
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-xl">
              <SectionEyebrow number="03" label={t.projects.eyebrow} />
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20 text-accent">
                  <FolderGit2 className="h-6 w-6" />
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
                  {t.projects.title}
                </h2>
              </div>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                {t.projects.subtitle}
              </p>
            </div>

            {/* Sliding Filter Pills */}
            <div
              role="tablist"
              aria-label={t.projects.title}
              className="relative inline-flex flex-wrap items-center gap-1 p-1.5 rounded-xl bg-card/80 backdrop-blur-md border border-border/70 shadow-sm self-start lg:self-auto"
            >
              {pillStyle.ready && (
                <span
                  aria-hidden="true"
                  style={{
                    transform: `translate3d(${pillStyle.left}px, ${pillStyle.top}px, 0)`,
                    width: `${pillStyle.width}px`,
                    height: `${pillStyle.height}px`,
                  }}
                  className="pointer-events-none absolute left-0 top-0 rounded-lg bg-accent shadow-sm shadow-accent/35 transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
              )}

              {filters.map((filter) => {
                const isActive = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    ref={(el) => {
                      tabRefs.current[filter.id] = el
                    }}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleFilterChange(filter.id)}
                    className={`relative z-10 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{filter.label}</span>
                    <span
                      className={`text-[11px] font-semibold px-1.5 py-0.5 rounded-md leading-none transition-colors ${
                        isActive ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {filter.count}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {filteredProjects.map((project, index) => {
            const typeMeta = getTypeMeta(project.type)
            const TypeIcon = typeMeta.icon
            const hasImageError = Boolean(failedImages[project.image])
            const hasGallery = Boolean(project.gallery && project.gallery.length > 0)
            const hasSecondaryAction = Boolean(project.liveUrl || hasGallery)

            return (
              <SpotlightCard
                key={`${activeFilter}-${project.title}`}
                style={{ animationDelay: `${index * 65}ms` }}
                className="rounded-2xl animate-fade-up-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-accent/10"
              >
                <Card className="group relative h-full overflow-hidden rounded-2xl pt-0 pb-0 gap-0 flex flex-col justify-between border border-border/70 bg-card/85 backdrop-blur-sm text-card-foreground transition-colors duration-300 hover:border-accent/50">
                  {/* Hover top gradient accent line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"
                  />

                  <div className="flex flex-col flex-1">
                    {/* Project Preview Media */}
                    <div
                      className={`aspect-[1534/695] w-full overflow-hidden bg-card border-b border-border/60 relative ${
                        project.visual === "iaew-architecture" ? "min-h-[225px] sm:min-h-0" : ""
                      } ${hasGallery ? "cursor-pointer" : ""}`}
                      onClick={() => {
                        if (hasGallery && project.gallery) {
                          openGallery(project.gallery, project.title)
                        }
                      }}
                    >
                      {project.visual === "iaew-architecture" ? (
                        <IaewArchitecturePreview
                          language={language}
                          hint={t.projects.diagramHint}
                        />
                      ) : !hasImageError && project.image ? (
                        <img
                          src={project.image}
                          alt={project.title}
                          onError={() => handleImageError(project.image)}
                          className="w-full h-full object-cover block transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2.5 bg-gradient-to-br from-background via-card to-accent/15 px-6 text-center">
                          <div className="p-3 rounded-2xl bg-accent/10 border border-accent/25 text-accent">
                            <TypeIcon className="h-7 w-7" />
                          </div>
                          <span className="text-sm font-semibold text-foreground/90 tracking-tight">
                            {project.title}
                          </span>
                        </div>
                      )}

                      {/* Category Badge */}
                      <div className="absolute top-3.5 right-3.5 z-10 pointer-events-none">
                        <Badge
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full backdrop-blur-md border text-xs font-medium shadow-md ${typeMeta.badgeClass}`}
                        >
                          <TypeIcon className="h-3.5 w-3.5" />
                          {typeMeta.label}
                        </Badge>
                      </div>

                      {/* Gallery indicator pill */}
                      {hasGallery && project.gallery && (
                        <div className="absolute bottom-3 left-3.5 z-10">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-xs font-medium text-white/95 transition-colors group-hover:bg-accent group-hover:border-accent/60">
                            <Images className="h-3.5 w-3.5" />
                            {project.gallery.length} {t.projects.galleryPhotos}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      {project.subtitle && (
                        <div className="flex items-center gap-2 mb-1.5">
                          <span className={`h-1.5 w-1.5 rounded-full ${typeMeta.accentDot}`} />
                          <span className="text-xs font-medium tracking-wide text-muted-foreground">
                            {project.subtitle}
                          </span>
                        </div>
                      )}

                      <h3 className="text-xl font-bold text-foreground tracking-tight mb-2.5 transition-colors duration-200 group-hover:text-accent">
                        {project.title}
                      </h3>

                      <p className="text-muted-foreground leading-relaxed mb-5 text-sm sm:text-[15px]">
                        {project.description}
                      </p>

                      <div className="mt-auto flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="text-xs font-medium px-2.5 py-0.5 rounded-md bg-secondary/50 border border-border/60 text-foreground/85 transition-colors hover:border-accent/50 hover:text-foreground"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 py-4 border-t border-border/50 bg-background/25 relative z-20">
                    <div className="flex items-center gap-2.5">
                      {project.githubUrl ? (
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className={`flex-1 h-9 rounded-lg font-medium transition-all duration-200 ${
                            !hasSecondaryAction
                              ? "bg-accent/15 border-accent/40 text-accent hover:bg-accent hover:border-accent hover:text-white"
                              : "bg-card/60 border-border/80 hover:border-accent hover:bg-accent hover:text-white"
                          }`}
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              posthog.capture("project_link_clicked", {
                                project: project.title,
                                target: "github",
                              })
                            }
                          >
                            <Github className="mr-2 h-4 w-4" />
                            {t.projects.code}
                          </a>
                        </Button>
                      ) : null}

                      {project.liveUrl ? (
                        <Button
                          variant="outline"
                          size="sm"
                          asChild
                          className="flex-1 h-9 rounded-lg bg-accent/15 border-accent/40 text-accent hover:bg-accent hover:border-accent hover:text-white font-medium transition-all duration-200"
                        >
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() =>
                              posthog.capture("project_link_clicked", {
                                project: project.title,
                                target: "live_demo",
                              })
                            }
                          >
                            <span>{t.projects.demo}</span>
                            <ArrowUpRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        </Button>
                      ) : hasGallery && project.gallery ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openGallery(project.gallery!, project.title)}
                          className="flex-1 h-9 rounded-lg bg-accent/15 border-accent/40 text-accent hover:bg-accent hover:border-accent hover:text-white font-medium transition-all duration-200 cursor-pointer"
                        >
                          <Images className="mr-2 h-4 w-4" />
                          {t.projects.viewMore}
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </Card>
              </SpotlightCard>
            )
          })}
        </div>

        {/* GitHub Footer CTA */}
        <Reveal delay={120}>
          <div className="mt-14 text-center">
            <Button
              variant="outline"
              size="lg"
              asChild
              className="rounded-xl border-border/80 hover:border-accent hover:bg-accent hover:text-white text-foreground font-semibold px-8 py-6 text-base bg-card/70 backdrop-blur-sm transition-all duration-200 hover:scale-[1.03] shadow-sm"
            >
              <a href="https://github.com/facudelboca" target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-5 w-5" />
                {t.projects.viewMoreGithub}
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </a>
            </Button>
          </div>
        </Reveal>
      </div>

      {/* Gallery Modal */}
      {selectedGallery && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fade-in">
          <div className="absolute inset-0 cursor-zoom-out" onClick={closeGallery} />

          {/* Modal Top Bar */}
          <div className="absolute top-4 inset-x-4 sm:inset-x-6 z-50 flex items-center justify-between pointer-events-none">
            <div className="pointer-events-auto inline-flex items-center gap-3 px-4 py-2 rounded-full bg-black/60 border border-white/10 backdrop-blur-md">
              <span className="text-sm font-semibold text-white">{projectTitle}</span>
              <span className="text-xs font-medium text-white/60">
                {currentIndex + 1} / {selectedGallery.length}
              </span>
            </div>

            <button
              onClick={closeGallery}
              className="pointer-events-auto p-2.5 rounded-full bg-black/60 border border-white/10 hover:bg-accent hover:border-accent text-white backdrop-blur-md transition-all cursor-pointer hover:scale-105 active:scale-95 focus:outline-none"
              aria-label={t.projects.closeGallery}
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Gallery Content */}
          <div className="relative z-10 w-full max-w-5xl flex flex-col items-center justify-center max-h-[95vh] pt-12 animate-scale-up">
            <div className="relative w-full flex items-center justify-center">
              <img
                src={selectedGallery[currentIndex].url}
                alt={selectedGallery[currentIndex].description}
                className="max-w-full max-h-[70vh] sm:max-h-[76vh] object-contain transition-all duration-300 select-none rounded-xl shadow-2xl border border-white/10"
              />

              <button
                onClick={prevImage}
                className="absolute left-2 sm:left-4 p-3 rounded-full bg-black/60 border border-white/10 hover:bg-accent hover:border-accent text-white backdrop-blur-md transition-all cursor-pointer focus:outline-none hover:scale-105 active:scale-95"
                aria-label={t.projects.prevImage}
              >
                <ChevronLeft className="h-6 w-6" />
              </button>

              <button
                onClick={nextImage}
                className="absolute right-2 sm:right-4 p-3 rounded-full bg-black/60 border border-white/10 hover:bg-accent hover:border-accent text-white backdrop-blur-md transition-all cursor-pointer focus:outline-none hover:scale-105 active:scale-95"
                aria-label={t.projects.nextImage}
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </div>

            {/* Description & Page Indicators */}
            <div className="mt-4 text-center px-4 max-w-2xl">
              <p className="text-sm sm:text-base font-medium text-white/90 leading-relaxed drop-shadow-md">
                {selectedGallery[currentIndex].description}
              </p>

              <div className="flex justify-center gap-2 mt-3">
                {selectedGallery.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      currentIndex === idx ? "bg-accent w-6" : "bg-white/30 w-1.5 hover:bg-white/50"
                    }`}
                    aria-label={`Slide ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
