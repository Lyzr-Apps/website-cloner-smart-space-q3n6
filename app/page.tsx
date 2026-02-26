'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { callAIAgent } from '@/lib/aiAgent'
import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaDocker,
  FaAws,
  FaGithub,
  FaLinkedin,
  FaGitAlt,
  FaJava,
  FaDatabase,
  FaFigma,
} from 'react-icons/fa'
import {
  SiNextdotjs,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiRedis,
  SiExpress,
  SiFastapi,
  SiDjango,
  SiVercel,
  SiOpenai,
  SiHtml5,
  SiCss3,
} from 'react-icons/si'
import {
  HiOutlineCode,
  HiOutlineBriefcase,
  HiOutlineAcademicCap,
  HiOutlineMail,
  HiOutlineChevronDown,
  HiOutlineX,
  HiOutlineArrowRight,
} from 'react-icons/hi'
import {
  BsChatDotsFill,
  BsSendFill,
  BsArrowUpRight,
  BsTwitterX,
  BsLightningChargeFill,
  BsStars,
} from 'react-icons/bs'
import {
  IoSparkles,
  IoRocketOutline,
  IoCodeSlash,
  IoLayersOutline,
  IoChatbubblesOutline,
} from 'react-icons/io5'

// ---- CONSTANTS ----
const AGENT_ID = '699fd9aa14496ac78bf44785'
const RAG_ID = '699fd999f572c99c0ffb7592'

const THEME_VARS = {
  '--background': '0 0% 100%',
  '--foreground': '222 47% 11%',
  '--card': '0 0% 98%',
  '--card-foreground': '222 47% 11%',
  '--primary': '222 47% 11%',
  '--primary-foreground': '210 40% 98%',
  '--secondary': '210 40% 96%',
  '--secondary-foreground': '222 47% 11%',
  '--accent': '210 40% 92%',
  '--accent-foreground': '222 47% 11%',
  '--muted': '210 40% 94%',
  '--muted-foreground': '215 16% 47%',
  '--border': '214 32% 91%',
  '--input': '214 32% 85%',
  '--ring': '222 47% 11%',
  '--destructive': '0 84% 60%',
} as React.CSSProperties

// ---- TYPES ----
interface ChatMessage {
  role: 'user' | 'agent' | 'error'
  content: string
  sources?: string[]
  timestamp: number
}

interface Project {
  title: string
  description: string
  techStack: string[]
  icon: React.ReactNode
}

interface Experience {
  company: string
  role: string
  dates: string
  description: string
  icon: React.ReactNode
}

interface SkillCategory {
  name: string
  skills: { name: string; icon: React.ReactNode }[]
}

// ---- DATA ----
const PROJECTS: Project[] = [
  {
    title: 'AI Portfolio Assistant',
    description: 'AI-powered portfolio chatbot using RAG to answer visitor questions about projects, skills, and experience in real-time.',
    techStack: ['Next.js', 'OpenAI', 'Lyzr', 'RAG'],
    icon: <IoSparkles className="w-6 h-6" />,
  },
  {
    title: 'E-Commerce Platform',
    description: 'Full-stack shopping platform with product catalog, cart management, secure checkout, and admin dashboard.',
    techStack: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    icon: <IoLayersOutline className="w-6 h-6" />,
  },
  {
    title: 'Task Management App',
    description: 'Collaborative project management tool with real-time updates, task assignments, and team workspaces.',
    techStack: ['Next.js', 'Prisma', 'PostgreSQL', 'WebSockets'],
    icon: <HiOutlineCode className="w-6 h-6" />,
  },
  {
    title: 'Real-Time Chat Application',
    description: 'WebSocket-based messaging platform with group chats, file sharing, and presence indicators.',
    techStack: ['Socket.io', 'Express', 'React', 'Redis'],
    icon: <IoChatbubblesOutline className="w-6 h-6" />,
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'Interactive analytics dashboard with dynamic charts, filters, and data export capabilities.',
    techStack: ['D3.js', 'React', 'Python', 'FastAPI'],
    icon: <BsLightningChargeFill className="w-6 h-6" />,
  },
  {
    title: 'Blog Platform',
    description: 'Content management system with Markdown/MDX support, syntax highlighting, and SEO optimization.',
    techStack: ['Next.js', 'MDX', 'Tailwind', 'Vercel'],
    icon: <IoCodeSlash className="w-6 h-6" />,
  },
]

const EXPERIENCE: Experience[] = [
  {
    company: 'Tech Startup',
    role: 'Full-Stack Developer',
    dates: '2023 - Present',
    description: 'Building scalable web applications with React, Next.js, and Node.js. Leading frontend architecture decisions and mentoring junior developers.',
    icon: <IoRocketOutline className="w-5 h-5" />,
  },
  {
    company: 'Digital Agency',
    role: 'Frontend Developer Intern',
    dates: '2022 - 2023',
    description: 'Developed responsive user interfaces for client projects. Collaborated with design and backend teams to deliver pixel-perfect implementations.',
    icon: <HiOutlineBriefcase className="w-5 h-5" />,
  },
  {
    company: 'Freelance',
    role: 'Freelance Developer',
    dates: '2021 - 2022',
    description: 'Built custom websites and web applications for small businesses. Managed full project lifecycle from requirements to deployment.',
    icon: <HiOutlineCode className="w-5 h-5" />,
  },
  {
    company: 'University',
    role: 'Computer Science Student',
    dates: '2019 - 2023',
    description: 'B.Tech in Computer Science & Engineering. Focused on algorithms, data structures, and software engineering principles.',
    icon: <HiOutlineAcademicCap className="w-5 h-5" />,
  },
]

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Languages',
    skills: [
      { name: 'JavaScript', icon: <SiJavascript className="w-4 h-4" /> },
      { name: 'TypeScript', icon: <SiTypescript className="w-4 h-4" /> },
      { name: 'Python', icon: <FaPython className="w-4 h-4" /> },
      { name: 'Java', icon: <FaJava className="w-4 h-4" /> },
      { name: 'SQL', icon: <FaDatabase className="w-4 h-4" /> },
    ],
  },
  {
    name: 'Frontend',
    skills: [
      { name: 'React', icon: <FaReact className="w-4 h-4" /> },
      { name: 'Next.js', icon: <SiNextdotjs className="w-4 h-4" /> },
      { name: 'Tailwind CSS', icon: <SiTailwindcss className="w-4 h-4" /> },
      { name: 'HTML', icon: <SiHtml5 className="w-4 h-4" /> },
      { name: 'CSS', icon: <SiCss3 className="w-4 h-4" /> },
    ],
  },
  {
    name: 'Backend',
    skills: [
      { name: 'Node.js', icon: <FaNodeJs className="w-4 h-4" /> },
      { name: 'Express', icon: <SiExpress className="w-4 h-4" /> },
      { name: 'FastAPI', icon: <SiFastapi className="w-4 h-4" /> },
      { name: 'Django', icon: <SiDjango className="w-4 h-4" /> },
    ],
  },
  {
    name: 'Databases',
    skills: [
      { name: 'PostgreSQL', icon: <SiPostgresql className="w-4 h-4" /> },
      { name: 'MongoDB', icon: <SiMongodb className="w-4 h-4" /> },
      { name: 'Redis', icon: <SiRedis className="w-4 h-4" /> },
    ],
  },
  {
    name: 'Tools & DevOps',
    skills: [
      { name: 'Git', icon: <FaGitAlt className="w-4 h-4" /> },
      { name: 'Docker', icon: <FaDocker className="w-4 h-4" /> },
      { name: 'AWS', icon: <FaAws className="w-4 h-4" /> },
      { name: 'Vercel', icon: <SiVercel className="w-4 h-4" /> },
      { name: 'Figma', icon: <FaFigma className="w-4 h-4" /> },
    ],
  },
  {
    name: 'AI / ML',
    skills: [
      { name: 'OpenAI', icon: <SiOpenai className="w-4 h-4" /> },
      { name: 'LangChain', icon: <BsStars className="w-4 h-4" /> },
      { name: 'RAG', icon: <IoSparkles className="w-4 h-4" /> },
    ],
  },
]

const QUICK_QUESTIONS = [
  "What are Krish's top projects?",
  'What tech stack does he use?',
  "Tell me about his experience",
]

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

// ---- MARKDOWN RENDERER ----
function formatInline(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  if (parts.length === 1) return text
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold">
        {part}
      </strong>
    ) : (
      part
    )
  )
}

function renderMarkdown(text: string) {
  if (!text) return null
  return (
    <div className="space-y-1.5">
      {text.split('\n').map((line, i) => {
        if (line.startsWith('### '))
          return (
            <h4 key={i} className="font-semibold text-sm mt-2 mb-1">
              {line.slice(4)}
            </h4>
          )
        if (line.startsWith('## '))
          return (
            <h3 key={i} className="font-semibold text-base mt-2 mb-1">
              {line.slice(3)}
            </h3>
          )
        if (line.startsWith('# '))
          return (
            <h2 key={i} className="font-bold text-lg mt-3 mb-2">
              {line.slice(2)}
            </h2>
          )
        if (line.startsWith('- ') || line.startsWith('* '))
          return (
            <li key={i} className="ml-4 list-disc text-sm">
              {formatInline(line.slice(2))}
            </li>
          )
        if (/^\d+\.\s/.test(line))
          return (
            <li key={i} className="ml-4 list-decimal text-sm">
              {formatInline(line.replace(/^\d+\.\s/, ''))}
            </li>
          )
        if (!line.trim()) return <div key={i} className="h-1" />
        return (
          <p key={i} className="text-sm leading-relaxed">
            {formatInline(line)}
          </p>
        )
      })}
    </div>
  )
}

// ---- ERROR BOUNDARY ----
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false, error: '' }
  }
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error: error.message }
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
          <div className="text-center p-8 max-w-md">
            <h2 className="text-xl font-semibold mb-2">Something went wrong</h2>
            <p className="text-muted-foreground mb-4 text-sm">{this.state.error}</p>
            <button
              onClick={() => this.setState({ hasError: false, error: '' })}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm"
            >
              Try again
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}

// ---- SECTION COMPONENTS ----

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setMobileOpen(false)
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/75 backdrop-blur-lg border-b border-border shadow-sm' : 'bg-transparent'}`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="text-lg font-semibold tracking-tight text-foreground"
        >
          KS
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-foreground"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? (
            <HiOutlineX className="w-5 h-5" />
          ) : (
            <div className="space-y-1.5">
              <span className="block w-5 h-0.5 bg-foreground"></span>
              <span className="block w-5 h-0.5 bg-foreground"></span>
              <span className="block w-3.5 h-0.5 bg-foreground"></span>
            </div>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-border">
          <div className="px-6 py-4 space-y-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="block text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

function HeroSection() {
  const [taglineVisible, setTaglineVisible] = useState(false)
  const [taglineText, setTaglineText] = useState('')
  const fullTagline = 'Building at the intersection of AI and web technologies.'

  useEffect(() => {
    const timer = setTimeout(() => setTaglineVisible(true), 400)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!taglineVisible) return
    let idx = 0
    const interval = setInterval(() => {
      idx++
      setTaglineText(fullTagline.slice(0, idx))
      if (idx >= fullTagline.length) clearInterval(interval)
    }, 30)
    return () => clearInterval(interval)
  }, [taglineVisible])

  const handleScroll = (id: string) => {
    const el = document.querySelector(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-blue-100/40 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-96 h-96 bg-indigo-100/30 rounded-full blur-3xl" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-md border border-border text-sm text-muted-foreground">
          <BsLightningChargeFill className="w-3.5 h-3.5 text-yellow-500" />
          Full-Stack Developer & AI Enthusiast
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
          Krish Soni
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-2 min-h-[2rem] font-medium">
          {taglineText}
          {taglineText.length < fullTagline.length && (
            <span className="inline-block w-0.5 h-5 bg-foreground ml-0.5 animate-pulse" />
          )}
        </p>

        <p className="text-sm text-muted-foreground mb-10 max-w-lg mx-auto leading-relaxed">
          Passionate about crafting elegant, performant applications that solve real-world problems. Based in India.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => handleScroll('#projects')}
            className="px-7 py-3 bg-foreground text-white rounded-xl font-medium text-sm hover:bg-foreground/90 transition-all duration-200 shadow-lg shadow-foreground/10 flex items-center gap-2"
          >
            View Projects
            <HiOutlineArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleScroll('#contact')}
            className="px-7 py-3 bg-white/70 backdrop-blur-md border border-border text-foreground rounded-xl font-medium text-sm hover:bg-white transition-all duration-200"
          >
            Get in Touch
          </button>
        </div>

        <div className="mt-16 flex items-center justify-center">
          <button
            onClick={() => handleScroll('#about')}
            className="animate-bounce text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Scroll down"
          >
            <HiOutlineChevronDown className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">About Me</h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">A glimpse into who I am and what drives me.</p>
        </div>

        <div className="grid md:grid-cols-5 gap-10 items-center">
          <div className="md:col-span-2 flex justify-center">
            <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl bg-gradient-to-br from-slate-200 via-blue-100 to-indigo-100 flex items-center justify-center shadow-xl border border-white/60 backdrop-blur-md">
              <span className="text-6xl font-bold text-foreground/20 select-none">KS</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <div className="bg-white/60 backdrop-blur-lg border border-white/30 rounded-2xl p-8 shadow-xl">
              <p className="text-foreground leading-relaxed mb-4">
                Hi, I am <span className="font-semibold">Krish Soni</span> -- a full-stack developer and AI enthusiast
                passionate about building innovative solutions at the intersection of AI and web technologies.
              </p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-8">
                I specialize in creating modern, performant web applications using React, Next.js, and Node.js. My recent
                work focuses on integrating AI capabilities into products, from RAG-based chatbots to intelligent automation
                pipelines. I believe in clean code, thoughtful UX, and shipping fast.
              </p>

              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">3+</p>
                  <p className="text-xs text-muted-foreground mt-1">Years Experience</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">15+</p>
                  <p className="text-xs text-muted-foreground mt-1">Projects Built</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-foreground">10+</p>
                  <p className="text-xs text-muted-foreground mt-1">Technologies</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">Projects</h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">A selection of things I have built and shipped.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, idx) => (
            <div
              key={idx}
              className="group bg-white/60 backdrop-blur-lg border border-white/30 rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-foreground mb-4 group-hover:bg-foreground group-hover:text-white transition-colors duration-300">
                {project.icon}
              </div>
              <h3 className="text-base font-semibold text-foreground mb-2">{project.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium bg-slate-100 text-muted-foreground rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">Skills & Tech Stack</h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">Technologies and tools I work with daily.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.name}
              className="bg-white/60 backdrop-blur-lg border border-white/30 rounded-2xl p-6 shadow-md"
            >
              <h3 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wide">{category.name}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-3 py-2 bg-slate-50 rounded-xl text-sm text-foreground border border-slate-100 hover:border-slate-200 hover:shadow-sm transition-all duration-200"
                  >
                    <span className="text-muted-foreground">{skill.icon}</span>
                    <span className="font-medium">{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-6 bg-gradient-to-b from-transparent via-slate-50/50 to-transparent">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">Experience</h2>
          <p className="text-muted-foreground max-w-md mx-auto text-sm">My professional journey so far.</p>
        </div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border" />

          <div className="space-y-8">
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="relative pl-16">
                <div className="absolute left-3 top-6 w-7 h-7 rounded-full bg-white border-2 border-border flex items-center justify-center text-muted-foreground z-10">
                  {exp.icon}
                </div>
                <div className="bg-white/60 backdrop-blur-lg border border-white/30 rounded-2xl p-6 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-1">
                    <h3 className="text-base font-semibold text-foreground">{exp.role}</h3>
                    <span className="text-xs font-medium text-muted-foreground bg-slate-100 px-3 py-1 rounded-full w-fit">
                      {exp.dates}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-muted-foreground mb-2">{exp.company}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <h2 className="text-3xl font-bold tracking-tight text-foreground mb-3">Get in Touch</h2>
        <p className="text-muted-foreground text-sm mb-10 max-w-md mx-auto">
          I am always open to discussing new projects, ideas, or opportunities to collaborate.
        </p>

        <div className="flex items-center justify-center gap-6 mb-10">
          <a
            href="https://github.com/krishsoni"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:shadow-md transition-all duration-200"
            aria-label="GitHub"
          >
            <FaGithub className="w-5 h-5" />
          </a>
          <a
            href="https://linkedin.com/in/krishsoni"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:shadow-md transition-all duration-200"
            aria-label="LinkedIn"
          >
            <FaLinkedin className="w-5 h-5" />
          </a>
          <a
            href="https://x.com/krishsoni"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:shadow-md transition-all duration-200"
            aria-label="Twitter / X"
          >
            <BsTwitterX className="w-5 h-5" />
          </a>
          <a
            href="mailto:krish@example.com"
            className="w-12 h-12 rounded-xl bg-white/60 backdrop-blur-md border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 hover:shadow-md transition-all duration-200"
            aria-label="Email"
          >
            <HiOutlineMail className="w-5 h-5" />
          </a>
        </div>

        <a
          href="mailto:krish@example.com"
          className="inline-flex items-center gap-2 px-7 py-3 bg-foreground text-white rounded-xl font-medium text-sm hover:bg-foreground/90 transition-all duration-200 shadow-lg shadow-foreground/10"
        >
          Say Hello
          <BsArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-muted-foreground">Krish Soni. All rights reserved.</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <IoSparkles className="w-3 h-3" />
          <span>Powered by AI</span>
        </div>
      </div>
    </footer>
  )
}

// ---- CHAT WIDGET ----
function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [activeAgentId, setActiveAgentId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, scrollToBottom])

  const handleSend = async (messageText?: string) => {
    const text = (messageText ?? input).trim()
    if (!text || loading) return

    const userMsg: ChatMessage = {
      role: 'user',
      content: text,
      timestamp: Date.now(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)
    setActiveAgentId(AGENT_ID)

    try {
      const result = await callAIAgent(text, AGENT_ID)

      if (result?.success) {
        const agentData = result?.response?.result
        const answer =
          agentData?.answer ??
          result?.response?.message ??
          'I could not find an answer to that question.'
        const sources = Array.isArray(agentData?.sources) ? agentData.sources : []

        const agentMsg: ChatMessage = {
          role: 'agent',
          content: typeof answer === 'string' ? answer : String(answer),
          sources,
          timestamp: Date.now(),
        }
        setMessages((prev) => [...prev, agentMsg])
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: 'error',
            content: result?.error ?? 'Something went wrong. Please try again.',
            timestamp: Date.now(),
          },
        ])
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'error',
          content: 'Network error. Please try again.',
          timestamp: Date.now(),
        },
      ])
    } finally {
      setLoading(false)
      setActiveAgentId(null)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-foreground text-white rounded-2xl shadow-xl shadow-foreground/20 flex items-center justify-center hover:scale-105 transition-transform duration-200 animate-bounce"
        style={{ animationDuration: '3s' }}
        aria-label="Open chat"
      >
        <BsChatDotsFill className="w-6 h-6" />
      </button>
    )
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 w-[380px] max-w-[calc(100vw-2rem)] h-[520px] flex flex-col bg-white/80 backdrop-blur-xl border border-white/30 rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-white/60 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center">
            <IoSparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-foreground">Ask Krish&apos;s AI</h3>
            <p className="text-xs text-muted-foreground">
              {activeAgentId ? 'Thinking...' : 'Online'}
            </p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(false)}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-slate-100 transition-colors"
          aria-label="Close chat"
        >
          <HiOutlineX className="w-4 h-4" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
        {messages.length === 0 && (
          <div className="space-y-4">
            <div className="bg-slate-50 rounded-2xl rounded-tl-md p-4 max-w-[85%]">
              <p className="text-sm text-foreground leading-relaxed">
                Hi! I am Krish&apos;s AI assistant. Ask me anything about his projects, skills, or experience.
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-xs text-muted-foreground font-medium">Quick questions:</p>
              {QUICK_QUESTIONS.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  disabled={loading}
                  className="block w-full text-left text-xs px-3 py-2.5 bg-white border border-border rounded-xl text-foreground hover:bg-slate-50 hover:border-slate-300 transition-colors disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg, idx) => (
          <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[85%] rounded-2xl p-3.5 ${msg.role === 'user' ? 'bg-foreground text-white rounded-br-md' : msg.role === 'error' ? 'bg-red-50 text-red-700 border border-red-100 rounded-bl-md' : 'bg-slate-50 text-foreground rounded-bl-md'}`}
            >
              {msg.role === 'agent' ? (
                <div>
                  <div className="text-sm leading-relaxed">{renderMarkdown(msg.content)}</div>
                  {Array.isArray(msg.sources) && msg.sources.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-slate-200">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Sources:</p>
                      {msg.sources.map((src, sIdx) => (
                        <p key={sIdx} className="text-xs text-muted-foreground truncate">
                          {src}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm leading-relaxed">{msg.content}</p>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-slate-50 rounded-2xl rounded-bl-md px-4 py-3 flex items-center gap-1.5">
              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border bg-white/60 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about Krish..."
            className="flex-1 px-4 py-2.5 bg-slate-50 border border-border rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-foreground/10 focus:border-foreground/20 transition-all"
            disabled={loading}
          />
          <button
            onClick={() => handleSend()}
            disabled={loading || !input.trim()}
            className="w-10 h-10 bg-foreground text-white rounded-xl flex items-center justify-center hover:bg-foreground/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex-shrink-0"
            aria-label="Send message"
          >
            <BsSendFill className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

// ---- AGENT STATUS ----
function AgentStatus() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white/60 backdrop-blur-lg border border-white/30 rounded-2xl p-5 shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <IoSparkles className="w-4 h-4 text-foreground" />
            <h3 className="text-sm font-semibold text-foreground">AI-Powered</h3>
          </div>
          <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
            <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">Portfolio Assistant Agent</p>
              <p className="text-xs text-muted-foreground truncate">RAG-powered chatbot answering questions about projects, skills, and experience</p>
            </div>
            <span className="text-xs text-green-600 font-medium bg-green-50 px-2 py-1 rounded-md flex-shrink-0">Active</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ---- SAMPLE DATA TOGGLE ----
function SampleDataToggle({ enabled, onToggle }: { enabled: boolean; onToggle: () => void }) {
  return (
    <div className="fixed top-20 right-6 z-30">
      <label className="flex items-center gap-2 px-3 py-2 bg-white/80 backdrop-blur-md border border-border rounded-xl shadow-sm cursor-pointer select-none">
        <span className="text-xs font-medium text-muted-foreground">Sample Data</span>
        <div
          onClick={onToggle}
          className={`relative w-9 h-5 rounded-full transition-colors duration-200 ${enabled ? 'bg-foreground' : 'bg-slate-200'}`}
        >
          <div
            className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-200 shadow-sm ${enabled ? 'translate-x-4' : 'translate-x-0'}`}
          />
        </div>
      </label>
    </div>
  )
}

// ---- MAIN PAGE ----
export default function Page() {
  const [sampleData, setSampleData] = useState(false)

  return (
    <ErrorBoundary>
      <div style={THEME_VARS} className="min-h-screen bg-background text-foreground font-sans">
        <Navbar />
        <SampleDataToggle enabled={sampleData} onToggle={() => setSampleData((prev) => !prev)} />
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <ContactSection />
        <AgentStatus />
        <Footer />
        <ChatWidget />
      </div>
    </ErrorBoundary>
  )
}
