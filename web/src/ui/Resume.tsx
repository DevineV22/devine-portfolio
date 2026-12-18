import { motion } from 'framer-motion'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/devine-cossie',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:devinev22@gmail.com',
  },
]

interface ResumeGroup {
  heading?: string
  logoImg?: string
  sub?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const IMG = `${import.meta.env.BASE_URL}images`
const RESUME: { title: string; entries: ResumeEntry[] } = {
  title: "Résumé",
  entries: [
    {
      period: "2021 – 2022",
      place: "University of Pretoria",
      role: "BCom Informatics (2021) · BCom Honours Informatics (2022)",
      logo: { src: `${IMG}/up.png`, alt: "University of Pretoria" },
      points: [
        "Informatics = business meets technology: information systems, business analytics",
        "Programming, databases & SQL, systems analysis & design",
        "Honours (NQF 8) with a research paper in information systems",
        "Bonus round: Basic South African Sign Language, University of the Free State (2018)",
      ],
    },
    {
      period: "Jan 2022 – Nov 2023",
      place: "Control Risks",
      role: "Junior Software Engineer · my first job!",
      logo: { src: `${IMG}/control-risks.png`, alt: "Control Risks" },
      points: [
        "Built web apps end to end — React, TypeScript, Material UI, MongoDB",
        "Shipped a Client Dashboard, the Conflict Check system and Power Platform apps for a global risk consultancy",
        "Won a company hackathon with an on-the-ground mobile app 🏆",
        "Azure AD B2C sign-in (custom policies)",
        "Worked to ISO 27001 security standards — while finishing my Honours part-time",
      ],
    },
    {
      period: "Mar – Jun 2024",
      place: "IQ Logistica",
      role: "UI Software Developer",
      logo: { src: `${IMG}/iq-logistica.png`, alt: "IQ Logistica" },
      points: [
        "Shipped Farmers Friend to the App Store and Google Play — iOS, Android and a web app",
        "FE and Mobile work. Responsive, cross-platform UIs in React, TypeScript and Material UI",
        "Wired the frontend into backend APIs",
      ],
    },
    {
      period: "Jul 2024 – Jan 2025",
      place: "Agnify",
      role: "Software Developer",
      logo: { src: `${IMG}/agnify.png`, alt: "Agnify" },
      points: [
        "Kept Farmers Friend growing on iOS and Android after its launch",
        "Built responsive web apps — React, TypeScript, Material UI, Ionic/Capacitor",
        "REST APIs and native Capacitor plugins",
      ],
    },
    {
      period: "2025 – Now",
      place: "Accenture → MTN",
      groups: [
        {
          heading: "Accenture",
          logoImg: `${IMG}/accenture-tile.png`,
          sub: "Jan 2025 – Jun 2026 · Consultant to MTN · Lead Design System Engineer",
          items: [
            "Built Paragon, MTN’s cross-platform design system — web, React Native, iOS, Android and micro-apps",
            "Led component library team, releases and CI/CD (GitHub Actions, Nx Release, semantic versioning)",
            "Turned Figma into production components with design tokens and Figma Code Connect",
            "Oversaw design system integration and reviews across MTN One App micro-apps and PWAs.",
          ],
        },
        {
          heading: "MTN",
          logoImg: `${IMG}/mtn-tile.png`,
          sub: "Jun 2026 – Now · Senior Software Developer · Technical Team Lead",
          items: [
            "Promoted from consultant to permanent employee",
            "Tech Lead of Hive Concierge (7 people): building the new MTN-wide intranet",
            "Upgrading the intranet with AI — an AI chat assistant, Node.js, Directus, BFFs and Entra ID single sign-on",
            "Teaching the team to work with AI agents: Claude models, MCP for Azure DevOps & Figma, shared agent skills",
            "Still own Paragon: 28 published libraries across 4 brands (MTN Core, MTN Play, MoMo, Bayobab)",
            "Leading design system integration within Hive, ensuring consistency and alignment with MTN’s design standards",
          ],
          links: SOCIAL_LINKS,
        },
      ],
    },
  ],
};

const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading = <span>{group.heading}</span>

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />

      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume() {
  const data = RESUME
  return (
    <section className="resume">
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
