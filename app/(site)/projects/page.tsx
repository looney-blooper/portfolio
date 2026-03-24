import React from "react"
import { WorkHero } from "./WorkHero"
import { ProjectsStatic } from "./ProjectsStatic"
import { RecruiterContact } from "@/app/components/RecruiterContact"
import { Metadata } from "next"
import { SITE_SLUGS } from "@/config/siteConfig"
import { projectsGraph } from "@/config/schemas"

export const metadata: Metadata = {
  title: "Mithun Arulmani - AI/ML Projects & Case Studies",
  description: "Featured work by Mithun Arulmani: Gated Transformers, LLM Reasoning Agents, Battery Health Anomaly Detection, and Brain Tumor Detection Systems.",
  keywords: ["Mithun Arulmani", "Projects", "AI/ML", "Deep Learning", "Computer Vision", "NLP", "Python", "Tensorflow", "PyTorch"],
  alternates: {
    canonical: SITE_SLUGS.projects,
  },
}
const page = () => {
  return (
    <main className="relative z-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectsGraph),
        }}
      />
      <WorkHero />
      <ProjectsStatic />
      <RecruiterContact />
    </main>
  )
}

export default page
