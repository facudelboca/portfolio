"use client"

import React, { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

/**
 * Top reading progress bar fixed to viewport edge.
 */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let rafId = 0
    const update = () => {
      const doc = document.documentElement
      const scrollable = doc.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`
      }
      rafId = 0
    }

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[60] pointer-events-none bg-transparent"
    >
      <div
        ref={barRef}
        style={{ transform: "scaleX(0)" }}
        className="h-full w-full origin-left bg-gradient-to-r from-accent/70 via-accent to-sky-400 shadow-[0_0_10px_hsl(var(--accent)/0.75)] transition-transform duration-75 ease-out"
      />
    </div>
  )
}

/**
 * Smooth scroll-triggered reveal wrapper using IntersectionObserver.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transform: visible ? "translate3d(0, 0, 0)" : `translate3d(0, ${y}px, 0)`,
      }}
      className={cn(
        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]",
        visible ? "opacity-100" : "opacity-0",
        className
      )}
    >
      {children}
    </div>
  )
}

/**
 * Mouse-tracking spotlight container (zero React re-renders on move).
 */
export function SpotlightCard({
  children,
  className,
  style,
}: {
  children: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`)
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      style={style}
      className={cn("group/spot relative overflow-hidden", className)}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            "radial-gradient(360px circle at var(--spot-x, -200px) var(--spot-y, -200px), hsl(var(--accent) / 0.13), transparent 65%)",
        }}
      />
      {children}
    </div>
  )
}

/**
 * Animated number counter triggered when visible in viewport.
 */
export function AnimatedCounter({
  value,
  decimals = 2,
  decimalSeparator = ",",
  duration = 1100,
}: {
  value: number
  decimals?: number
  decimalSeparator?: string
  duration?: number
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [display, setDisplay] = useState(() =>
    value.toFixed(decimals).replace(".", decimalSeparator)
  )
  const hasAnimated = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(value.toFixed(decimals).replace(".", decimalSeparator))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true
          const start = performance.now()
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - t, 3)
            const current = value * eased
            setDisplay(current.toFixed(decimals).replace(".", decimalSeparator))
            if (t < 1) {
              requestAnimationFrame(tick)
            } else {
              setDisplay(value.toFixed(decimals).replace(".", decimalSeparator))
            }
          }
          requestAnimationFrame(tick)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, decimals, decimalSeparator, duration])

  // Sync decimal separator on language toggle after animation completed
  useEffect(() => {
    if (hasAnimated.current) {
      setDisplay(value.toFixed(decimals).replace(".", decimalSeparator))
    }
  }, [decimalSeparator, value, decimals])

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  )
}

/**
 * Numbered monospace section eyebrow inspired by modern engineering studios.
 */
export function SectionEyebrow({
  number,
  label,
  centered = false,
}: {
  number: string
  label: string
  centered?: boolean
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent/90 mb-2",
        centered && "justify-center"
      )}
    >
      <span className="text-accent font-semibold">{number}</span>
      <span className="text-border">/</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  )
}
