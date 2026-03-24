import { Metadata } from "next"
import { SITE_CONFIG, SITE_NAP } from "@/config/siteConfig"
import { Icon } from "@/app/components/Icon"

export const metadata: Metadata = {
  title: `Resume - ${SITE_NAP.name} | ${SITE_CONFIG.title}`,
  description: `View the professional resume of ${SITE_NAP.name}, an AI/ML Developer.`,
}

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-gray-50 pt-28 pb-20 selection:bg-black selection:text-white">
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        {/* Action Bar */}
        <div className="mb-6 flex items-center justify-between no-print">
          <a
            href="/"
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors"
          >
            <Icon name="arrow-right" className="rotate-180 h-4 w-4" />
            Back to Portfolio
          </a>
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 transition-colors shadow-md"
          >
            <Icon name="arrow-right" className="-rotate-90 h-4 w-4" />
            Download PDF
          </a>
        </div>

        {/* PDF Viewer Container */}
        <div className="relative w-full aspect-[1/1.414] overflow-hidden rounded-xl bg-white shadow-2xl ring-1 ring-gray-900/5">
          <iframe 
            src="/resume.pdf#toolbar=0" 
            className="w-full h-full border-none"
            title="Mithun Arulmani Resume"
          />
          
          {/* Overlay for mobile/fallback */}
          <div className="absolute inset-0 z-10 pointer-events-none flex items-center justify-center bg-gray-50/20 backdrop-blur-[2px] opacity-0 hover:opacity-100 transition-opacity md:hidden">
             <div className="bg-white p-4 rounded-lg shadow-lg text-center pointer-events-auto">
                <p className="text-sm font-medium mb-2">Viewing on mobile?</p>
                <a href="/resume.pdf" className="text-blue-600 text-sm underline">Open PDF directly</a>
             </div>
          </div>
        </div>
      </div>

      {/* Global Print Styles (Optional fallback for PDF embedding) */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body { 
            background: white !important; 
            padding: 0 !important;
            margin: 0 !important;
          }
          .no-print { display: none !important; }
        }
      `}} />

    </main>
  )
}
