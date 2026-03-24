import Image from "next/image"
import clsx from "clsx"
import profilePhoto from "../images/profile.jpg"
import signature from "../images/signature.png"
import { Text, Typography } from "../ui/Elements"
import { AnimatedH2 } from "./ui/AnimatedH2"
import { ImageReveal } from "./ImageReveal"
import { MotionDiv } from "../utils/lazy-ui"

export const AboutSectionV2 = ({ className = "" }: { className?: string }) => {
  return (
    <section id="about" className={clsx("border-y border-gray-200 bg-white", className)}>
      <div className="inside-container relative z-2">
        {/* HEADLINE */}
        <AnimatedH2>
          <span className="text-slate-500">About</span>
          <br />
          Mithun Arulmani
        </AnimatedH2>
        <div className="flex flex-col-reverse gap-12 md:flex-row md:gap-16">
          {/* ---------------- left column ---------------- */}

          <div className="flex [flex:1_0_0px] flex-col gap-6">
            {/* portrait + overlay icons */}

            <ImageReveal src={profilePhoto} alt="Mithun Arulmani" className="custom-shadow aspect-[4/4.5]" />

            {/* name + role */}
            <MotionDiv
              initial={{ opacity: 0, filter: "blur(10px)" }}
              whileInView={{ opacity: 1, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            >
              <Text as="h2" size="lg" className="font-medium">
                Mithun Arulmani
              </Text>
              <p className="text-sm text-gray-500">AI/ML Developer</p>
            </MotionDiv>
          </div>
          {/* ---------------- right column ---------------- */}
          <Typography as="article" size="lg" className="[flex:1.5_0_0px] space-y-8 text-slate-500">
            <div className="space-y-4">
              <p>
                I build <b>intelligent</b> systems that don&apos;t just run, they reason. When existing tools fall short, I design my own, blending AI with real-world usability. From <b>RAG</b>-powered assistants to <b>computer vision</b> models, I focus on making systems that are both smart and practical.
              </p>
              <p>
                I move fast from idea to working prototype, then refine with intent. My workflow leans on <b>Python, deep learning</b> frameworks, <b>APIs,</b> and <b>full-stack integration</b>. Clean pipelines, modular design, and measurable results over unnecessary complexity.
              </p>
              <p>
                My <b>philosophy</b> is clarity over clutter. If a system starts feeling heavy, I strip it down, rethink it, and rebuild it sharper.
              </p>
            </div>


          </Typography>
        </div>
      </div>
    </section>
  )
}
