export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksContent {
  title: string
  hint: string
  awardsLabel: string
  sections: WorkSection[]
}

export const WORKS: WorksContent = {
  title: "Works",
  hint: "Keep scrolling",
  awardsLabel: "Highlights",
  sections: [
    {
      id: "systems",
      no: "01",
      title: "Design Systems",
      tagline: "Accenture · MTN",
      items: [
        {
          name: "Paragon — MTN’s design system",
          meta: "28 libraries · web + iOS + android · 4 brands",
        },
        {
          name: "Figma → production components",
          meta: "Design tokens · Figma Code Connect",
        },
        {
          name: "Releases, CI/CD & the team behind them",
          meta: "Nx Release · GitHub Actions · semver",
        },
      ],
      awards: ["Promoted: consultant → MTN employee"],
      footer:
        "React · React Native · TypeScript · Nx · Turborepo · Jest · Figma",
    },
    {
      id: "mobile",
      no: "02",
      title: "Mobile Apps",
      tagline: "iOS · Android",
      items: [
        {
          name: "Farmers Friend",
          meta: "iOS + Android · IQ Logistica → Agnify",
        },
        {
          name: "MTN One",
          meta: "Paragon components in the MTN One Feature Apps",
        },
        {
          name: "Hackathon-winning field app",
          meta: "Control Risks",
        },
      ],
      footer: "React Native · Expo · Ionic/Capacitor · App Store · Google Play",
    },
    {
      id: "web",
      no: "03",
      title: "Web Apps",
      tagline: "Every company I’ve worked for",
      items: [
        {
          name: "MTN intranet (Hive Concierge)",
          meta: "MTN · PWA + AI chat · Tech Lead",
        },
        {
          name: "Paragon kitchensink",
          meta: "Accenture · component showcase",
        },
        { name: "Two responsive web apps", meta: "Agnify" },
        { name: "Farmers Friend web", meta: "IQ Logistica" },
        {
          name: "Client Dashboard & Conflict Check",
          meta: "Control Risks · React + C#/.NET + SQL",
        },
      ],
      footer:
        "React · TypeScript · Node.js BFFs · C#/.NET · SQL Server · Azure",
    },
    {
      id: "offclock",
      no: "04",
      title: "Off the Clock",
      tagline: "Run · Read · Puzzle · Pray",
      items: [
        {
          name: "Running",
          meta: "A quick 5km before I start the day",
        },
        {
          name: "Reading",
          meta: "Always two or three books in progress",
        },
        {
          name: "Puzzles & problem solving",
          meta: "TUKS chess team",
        },
        {
          name: "Child of God",
          meta: "Jesus follower · Church band",
        },
      ],
    },
  ],
};

export const SECTION_COVERS: Record<string, string> = {
  systems: `${import.meta.env.BASE_URL}works/covers/systems.jpg`,
  mobile: `${import.meta.env.BASE_URL}works/covers/mobile.jpg`,
  web: `${import.meta.env.BASE_URL}works/covers/web.jpg`,
  offclock: `${import.meta.env.BASE_URL}works/covers/offclock.jpg`,
}
