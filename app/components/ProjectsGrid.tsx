"use client"
import { AnimatedCard, HeroOffset } from "./ProjectCard/AnimatedCard"
import gtHadPreview from "@/app/images/gt-had-preview.png"
import pymathPreview from "@/app/images/pymath-preview.png"
import lyfePreview from "@/app/images/lyfe-preview.png"
import neuroscanPreview from "@/app/images/neuroscan-preview-v2.png"
import clsx from "clsx"
import { useOffset } from "../hooks/useOffset"
import { useIsMobile } from "../hooks/useMediaQuery"
import { useRef, useEffect } from "react"
import { useScroll, useSpring } from "motion/react"
import { useUI } from "@react-zero-ui/core"
import { externalLinks } from "@/config/siteConfig"

const ids = ["lyfe", "gt-had", "neuroscan", "pymath"]

export function ProjectsGrid({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const rawOffsets = useOffset(ids)
  const isMobile = useIsMobile()
  const isSmallScreen = useIsMobile(576)
  const responsiveScale = isMobile ? 0.34 : 0.8
  const [, setReveal] = useUI<"true" | "false">("reveal", "false")

  const { scrollYProgress } = useScroll({
    offset: isMobile ? ["start start", "10% start"] : ["start start", "15% start"],
  })
  const stiffness = isMobile ? 120 : 220
  const damping = isMobile ? 50 : 90

  const progress = useSpring(scrollYProgress, { stiffness, damping })

  const OFFSET_TUNING: Record<string, Partial<HeroOffset>> = {
    "gt-had": { rot: 9, s: responsiveScale, dx: isMobile ? -220 : -30, dy: isMobile ? -120 : -40 },
    "neuroscan": { rot: -5, s: responsiveScale, dx: isMobile ? -230 : -60, dy: isMobile ? -130 : -40 },
    "lyfe": { rot: 5, s: responsiveScale, dx: isMobile ? -225 : -45, dy: isMobile ? -130 : -25 },
    "pymath": { rot: 12, s: responsiveScale, dx: isMobile ? -230 : -50, dy: isMobile ? -110 : -10 },
  }

  const offsets = Object.fromEntries(
    ids.map((id) => {
      const base = rawOffsets[id]
      const t = OFFSET_TUNING[id]
      return [
        id,
        {
          x: base.x! + t.dx!,
          y: base.y! + t.dy!,
          rot: t.rot!,
          s: t.s ?? 1,
        },
      ]
    })
  )

  const triggerProgress = isMobile ? (isSmallScreen ? 0.15 : 0.2) : 0.5
  useEffect(() => {
    const unsubscribe = progress.on("change", (latest) => {
      if (latest >= triggerProgress) {
        setReveal("true") // Reveal ON
      } else {
        setReveal("false") // Reveal OFF
      }
    })

    return unsubscribe
  }, [progress, setReveal, triggerProgress])
  return (
    <section id="projects-grid" className={clsx("relative scroll-mt-36", className)} ref={ref}>
      <div className="relative z-4 grid grid-cols-1 grid-rows-1 gap-4 md:grid-cols-2 md:grid-rows-2">
        <AnimatedCard
          key={"gt-had"}
          src={gtHadPreview}
          alt={"GT-HAD - Preview"}
          offset={offsets["gt-had"]}
          className="aspect-video overflow-hidden rounded-2xl md:aspect-[4/3] lg:aspect-video"
          gridId="gt-had"
          color="#3B06D1"
          type="Hyperspectral Image Anomaly Detection"
          progress={progress}
          href="https://github.com/looney-blooper/HyperSpectral-Image-Anomaly-Detection"
          dataText="View on GitHub"
        />
        <AnimatedCard
          key="pymath"
          src={pymathPreview}
          alt={"PYMATH Preview"}
          offset={offsets["pymath"]}
          className="aspect-video overflow-hidden rounded-2xl md:aspect-[4/3] lg:aspect-video"
          gridId="pymath"
          color="#024EFC"
          type="Tool-Integrated Reasoning"
          progress={progress}
          href="https://huggingface.co/mithun017/qwen2.5-math-7b-tir-GGUF"
          dataText="View Project"
        />

        <AnimatedCard
          key="lyfe"
          src={lyfePreview}
          alt={"LYFE Preview"}
          offset={offsets["lyfe"]}
          className="aspect-video overflow-hidden rounded-2xl md:aspect-[4/3] lg:aspect-video"
          gridId="lyfe"
          color="#DA961A"
          type="Battery Health Anomaly"
          progress={progress}
          href="https://github.com/looney-blooper/battery_health_app"
          dataText="View on GitHub"
        />
        <AnimatedCard
          key={"neuroscan"}
          src={neuroscanPreview}
          alt={"NEUROSCAN Preview"}
          offset={offsets["neuroscan"]}
          className="aspect-video overflow-hidden rounded-2xl md:aspect-[4/3] lg:aspect-video"
          gridId="neuroscan"
          color="#13739C"
          type="Brain Tumor Detection"
          progress={progress}
          href="https://github.com/looney-blooper/Brain-Tumor-Detector"
          dataText="View on GitHub"
        />
      </div>
    </section>
  )
}
