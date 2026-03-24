export const DOMAIN_URL = "https://www.austinserb.com"

export const SITE_CONFIG = {
  title: "Mithun Arulmani - AI/ML Developer Portfolio",
  description: "Portfolio of Mithun Arulmani, specialized in Deep Learning, Computer Vision, and Generative AI.",
  url: DOMAIN_URL ?? "http://localhost:3000",
  siteName: "Mithun Arulmani",
  keywords: ["Mithun Arulmani", "AI/ML Developer", "Python", "C++", "Tensorflow", "Langchain", "Deep Learning", "Generative AI"],
  ogImage: "/assets/bg-home-poster-optimized.webp",
  logo: "/logo.jpg",
} as const

export const SITE_NAP = {
  name: "Mithun Arulmani",
  googleBusinessType: "LocalBusiness" as const,
  contact: "Mithun Arulmani",
  contactTitle: "AI/ML Developer",
  email: "mithunarulmani017@gmail.com",
  phone: "+916383185766",
  formattedPhone: "+91 6383185766",
  addressLink: "https://www.google.com/maps/place/Tamil+Nadu,+India",
  street: "",
  city: "Tamil Nadu",
  state: "India",
  zipCode: "",
  openingHours: [{ days: "Mon - Sat", hours: "9am - 6pm" }] as const,
  googleReviewLink: "",
  profiles: {
    facebook: "",
    linkedIn: "https://linkedin.com/in/mithun-arulmani",
    yelp: "",
    pinterest: "",
    gbp: "",
    github: "https://github.com/looney-blooper",
    resume: "/resume.pdf",
    x: "",
  } as const,
  logo: "/logo.jpg",
  favicon: "/favicon.ico",
  images: ["https://www.serbyte.net/logo.jpg", "https://www.serbyte.net/assets/bg-home-poster-optimized.webp"],
} as const

export const SITE_SLUGS = {
  home: "/",
  projects: "/projects",
  resume: "/resume",
  contact: "/#contact",
  about: "/#about-austin-serb",
  projectLinks: {
    iao: "/projects/iron-and-oak",
    automedics: "/projects/automedics",
    bespoke: "/projects/bespoke",
  },
} as const

export const externalLinks = {
  vetsChoice: "https://vetschoiceinsurance.com/",
  zeroIconSprite: "https://github.com/react-zero-ui/icon-sprite",
  zeroCore: "https://github.com/react-zero-ui/core",
  entitled: "https://be-entitled.com/",
} as const

const flattenSlugs = (obj: Record<string, string | Record<string, string>>): string[] => {
  return Object.values(obj).flatMap((value) => (typeof value === "string" ? [value] : flattenSlugs(value)))
}

export const ALL_PAGES: string[] = Object.values(SITE_SLUGS).flatMap((value) => (typeof value === "string" ? [value] : flattenSlugs(value)))
