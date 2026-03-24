"use client"
import { Icon } from "@/app/components/Icon"

export function PrintButton() {
  return (
    <button
      onClick={() => typeof window !== "undefined" && window.print()}
      className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors shadow-md"
    >
      <Icon name="arrow-right" className="-rotate-90 h-4 w-4" />
      Download PDF
    </button>
  )
}
