import { StaticImageData } from "next/image"
import { Card } from "@/app/components/ProjectCard/Card"
import gtHadPreview from "@/app/images/gt-had-preview.png"
import pymathPreview from "@/app/images/pymath-preview.png"
import lyfePreview from "@/app/images/lyfe-preview.png"
import neuroscanPreview from "@/app/images/neuroscan-preview-v2.png"
import aramAiPreview from "@/app/images/aram-ai-preview.png"
import { Link } from "@/app/utils/Link"
import { externalLinks, SITE_SLUGS } from "@/config/siteConfig"

type StaticProject = {
  id: string
  src: StaticImageData
  alt: string
  color: string
  type: string
  text: string
  href: string
  dataText: string
  ariaLabel: string
  isExternal: boolean
}

export const STATIC_PROJECTS: StaticProject[] = [
  {
    id: "gt-had",
    src: gtHadPreview,
    alt: "GT-HAD Preview",
    color: "#3B06D1",
    type: "Hyperspectral Anomaly Detection",
    text: "View on GitHub",
    href: "https://github.com/looney-blooper/HyperSpectral-Image-Anomaly-Detection",
    dataText: "View on GitHub",
    ariaLabel: "View GT-HAD on GitHub",
    isExternal: true,
  },
  {
    id: "pymath",
    src: pymathPreview,
    alt: "PYMATH Preview",
    color: "#024EFC",
    type: "Tool-Integrated Reasoning Agent",
    text: "View Project",
    href: "https://huggingface.co/mithun017/qwen2.5-math-7b-tir-GGUF",
    dataText: "View Project",
    ariaLabel: "View PYMATH on HuggingFace",
    isExternal: true,
  },
  {
    id: "lyfe",
    src: lyfePreview,
    alt: "LYFE Preview",
    color: "#DA961A",
    type: "Battery Health Anomaly Detection",
    text: "View on GitHub",
    href: "https://github.com/looney-blooper/battery_health_app",
    dataText: "View on GitHub",
    ariaLabel: "View LYFE on GitHub",
    isExternal: true,
  },
  {
    id: "neuroscan",
    src: neuroscanPreview,
    alt: "NEUROSCAN Preview",
    color: "#13739C",
    type: "Brain Tumor Detection (MRI)",
    text: "View on GitHub",
    href: "https://github.com/looney-blooper/Brain-Tumor-Detector",
    dataText: "View on GitHub",
    ariaLabel: "View NEUROSCAN on GitHub",
    isExternal: true,
  },
  {
    id: "aram-ai",
    src: aramAiPreview,
    alt: "ARAM AI Preview",
    color: "#000000",
    type: "Real-Time Legal Assistant",
    text: "Contact for Demo",
    href: "/#contact",
    dataText: "Contact for Demo",
    ariaLabel: "Contact for ARAM AI Demo",
    isExternal: false,
  },
]

export const ProjectsStatic: React.FC = () => {
  return (
    <section className="border-t border-slate-200 py-8 md:py-12">
      <div className="mx-auto w-full max-w-5xl px-6 md:px-12">
        <div className="relative z-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {STATIC_PROJECTS.map((project) => {
            const ProjectWrapper = project.isExternal ? "a" : Link
            const wrapperProps = project.isExternal
              ? {
                  href: project.href,
                  target: "_blank",
                  rel: "noopener",
                  "data-text": project.dataText,
                  "aria-label": project.ariaLabel,
                }
              : {
                  href: project.href,
                  "data-text": project.dataText,
                  "aria-label": project.ariaLabel,
                  prefetch: true,
                }

            return (
              <ProjectWrapper key={project.id} {...wrapperProps} className="aspect-video overflow-hidden rounded-2xl md:aspect-[4/3] lg:aspect-video">
                <Card src={project.src} alt={project.alt} color={project.color} type={project.type} reveal={false} text={project.text} />
              </ProjectWrapper>
            )
          })}
        </div>
      </div>
    </section>
  )
}
