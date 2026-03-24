"use client"
import React from "react"

export const PhysicsBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-[-1] overflow-hidden opacity-10">
      <svg className="absolute h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.2" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Orbit 1 */}
        <ellipse cx="50%" cy="50%" rx="30%" ry="15%" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" transform="rotate(30, 500, 500)" />
        <ellipse cx="50%" cy="50%" rx="45%" ry="20%" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" transform="rotate(-40, 500, 500)" />
        <ellipse cx="50%" cy="50%" rx="60%" ry="25%" fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" transform="rotate(10, 500, 500)" />

        {/* Atom Core */}
        <circle cx="50%" cy="50%" r="5" fill="currentColor" opacity="0.8" />
        <circle cx="50%" cy="50%" r="2" fill="white" />

        {/* Trajectories / Sine waves */}
        <path d="M -100 200 Q 250 100 500 400 T 1100 300" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5, 10" opacity="0.4" />
        <path d="M -100 800 Q 300 900 600 600 T 1200 700" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3, 5" opacity="0.3" />
        
        {/* Constellations / Nodes */}
        <g stroke="currentColor" strokeWidth="0.5" fill="currentColor" opacity="0.6">
          <circle cx="10%" cy="20%" r="2" />
          <circle cx="15%" cy="25%" r="3" />
          <circle cx="8%" cy="30%" r="1" />
          
          <circle cx="85%" cy="15%" r="2" />
          <circle cx="90%" cy="22%" r="1.5" />
          <circle cx="82%" cy="28%" r="1" />

          <circle cx="75%" cy="85%" r="3" />
          <circle cx="80%" cy="80%" r="2" />
          <circle cx="70%" cy="75%" r="2.5" />
          <circle cx="65%" cy="82%" r="1" />
        </g>
      </svg>
    </div>
  )
}
