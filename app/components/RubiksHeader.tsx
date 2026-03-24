"use client"
import React from "react"
import { m } from "motion/react"

const colors = ["#FF3B30", "#34C759", "#007AFF", "#FFCC00", "#FF9500", "#FFFFFF"]

export const RubiksHeader: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-gray-50 py-4 shadow-sm border-b border-gray-200">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 md:px-8">
        <div className="flex items-center gap-2">
          <div className="grid grid-cols-3 gap-1">
            {Array.from({ length: 9 }).map((_, i) => (
              <m.div
                key={i}
                initial={{ rotateX: 0, rotateY: 0 }}
                animate={{
                  rotateX: [0, 90, 180, 270, 360],
                  rotateY: [0, 90, 180, 270, 360],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.1,
                }}
                style={{
                  backgroundColor: colors[i % colors.length],
                }}
                className="h-3 w-3 rounded-sm shadow-sm md:h-4 md:w-4"
              />
            ))}
          </div>
          <m.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="ml-4 flex flex-col"
          >
            <span className="text-sm font-semibold tracking-wider text-gray-800 uppercase">Interactive Modularity</span>
            <span className="text-xs text-gray-500">Structured like a cube, boundless as the universe.</span>
          </m.div>
        </div>

        <div className="hidden md:flex items-center gap-1 opacity-80">
           {colors.map((c, i) => (
             <m.div
               key={`bar-${i}`}
               initial={{ height: 10 }}
               animate={{ height: [10, 20, 10] }}
               transition={{
                 duration: 1.5,
                 repeat: Infinity,
                 ease: "easeInOut",
                 delay: i * 0.2,
               }}
               className="w-1.5 rounded-full"
               style={{ backgroundColor: c }}
             />
           ))}
        </div>
      </div>
    </div>
  )
}
