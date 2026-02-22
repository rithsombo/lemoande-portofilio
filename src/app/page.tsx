import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";

const workProjects = [
  {
    title: "IU APP",
    description:
      "Built an official full-stack mobile application for International University (IU), delivering a smooth student experience with secure access to university services.",
    meta: "Full-Stack • React Native • .NET",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Live.",
    description:
      "Developed an e-ticketing web platform that enables users to browse events, purchase tickets online, and receive digital confirmations securely.",
    meta: "Web Platform • Ticketing",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Cambotickets",
    description:
      "Contributed to a multi-service booking platform connecting customers with bus, taxi, and ferry providers, supporting schedule aggregation and seamless reservations.",
    meta: "Booking System • Multi-Provider Integration",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Cigardash",
    description:
      "Built an e-commerce website for premium cigars with product catalog browsing, cart and checkout flow, and secure online purchasing experience.",
    meta: "E-Commerce • Checkout",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Go.Cinema",
    description:
      "Developed a cinema ticket booking mini app embedded within a banking super app, enabling movie discovery, real-time seat selection, and secure ticket purchasing.",
    meta: "Mini App • Banking Integration • Ticketing",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Go.Tickets",
    description:
      "Built a concert ticket booking mini app hosted inside a banking application, connecting event organizers with users through secure in-app ticket purchasing.",
    meta: "Mini App • Events • Payment Flow",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Dakini Festival",
    description:
      "Designed and built a responsive festival website using WordPress and Elementor, delivering a modern layout for event details, schedules, and announcements.",
    meta: "WordPress • Elementor",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop"
  }
];


const featuredProjects = [
  {
    title: "Live.",
    role: "Frontend Developer",
    summary:
      "Developed the frontend for an e-ticketing platform, focusing on clean event browsing, smooth ticket purchase flow, and a responsive user experience.",
    outcome: "Launched to production",
    stack: "Next.js, Tailwind CSS, API Integration",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "IU APP",
    role: "Full-Stack Developer",
    summary:
      "Built the official International University full-stack mobile application, delivering a complete student experience with secure authentication, API integration, and modern mobile UI.",
    outcome: "Official university app released",
    stack: "Full-Stack, React Native, .NET, REST API, SQL",
    image:
      "https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Cambotickets",
    role: "Frontend Developer",
    summary:
      "Worked on the frontend of a multi-service booking platform that enables customers to book bus, taxi, and ferry services through a unified interface.",
    outcome: "Launched multi-provider booking experience",
    stack: "Next.js, Tailwind CSS, Booking UI",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1200&auto=format&fit=crop"
  }
];




const schoolProjects = [
  {
    title: "E-Commerce Website",
    description:
      "Developed a full-stack e-commerce web application using Flask for the backend and HTML/CSS/JavaScript for the frontend. Implemented product management, shopping cart, checkout flow, and Stripe payment integration.",
    meta: "Flask • Stripe • HTML/CSS/JS • Full-Stack",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Parking Management System",
    description:
      "Built a parking management system using Laravel to handle vehicle entry/exit tracking, parking slot management, and fee calculation with an admin dashboard.",
    meta: "Laravel • CRUD • Admin Dashboard",
    image:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Loan Management System",
    description:
      "Developed a loan management system using Laravel to manage customer records, loan approvals, repayment schedules, and status tracking through a structured dashboard interface.",
    meta: "Laravel • Business Logic • Dashboard",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Designed and developed a responsive personal portfolio website to showcase projects, technical skills, and professional experience.",
    meta: "Frontend • Responsive Design • UI/UX",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200&auto=format&fit=crop"
  }
];



const services = [
  "Frontend development for web and mobile apps",
  "Ticketing and booking flow interface implementation",
  "Full-stack school project development (Flask/Laravel)",
  "Responsive UI and API integration"
];

const process = [
  {
    step: "01",
    title: "Plan",
    detail: "Scope, timeline, and requirements."
  },
  {
    step: "02",
    title: "Build",
    detail: "Implement UI and connect data."
  },
  {
    step: "03",
    title: "Refine",
    detail: "QA, polish, and handoff."
  }
];

const metrics = [
  {
    value: "11",
    label: "Completed Projects",
    detail: "Work and academic projects shown in this portfolio."
  },
  {
    value: "7",
    label: "Work Projects",
    detail: "Including IU APP, Live., Cambotickets, and mini apps."
  },
  {
    value: "4",
    label: "School Projects",
    detail: "Built with Flask, Laravel, and frontend technologies."
  }
];

const experience = [
  {
    company: "IU",
    role: "Frontend Developer",
    period: "2023–Present",
    detail:
      "Worked on product interfaces including the IU mobile app with a focus on frontend delivery and API integration."
  },
  {
    company: "Wonderpass",
    role: "Frontend Developer",
    period: "2024–Present",
    detail:
      "Built and maintained ticketing and booking flows across web and mini app products."
  }
];

const testimonials = [
  {
    quote:
      "Strong ownership of frontend delivery, with clear ticket booking and checkout user flows.",
    name: "Project Team",
    role: "Collaboration Feedback",
    company: "Work Projects"
  },
  {
    quote:
      "Consistent execution across school systems, from backend logic to usable frontend interfaces.",
    name: "Academic Review",
    role: "Course Project Feedback",
    company: "SETEC Institute"
  }
];

export default function Home() {
  return (
    <main className="min-h-screen text-foreground">
      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/80 backdrop-blur">
        <div className="container flex items-center py-3 text-xs uppercase tracking-[0.3em] text-foreground/70">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-foreground" />
            Lémonade
          </div>
          <div className="ml-auto flex items-center gap-6">
            <div className="hidden items-center gap-6 md:flex">
              <a className="hover:text-foreground" href="#about">About</a>
              <a className="hover:text-foreground" href="#work">Work</a>
              <a className="hover:text-foreground" href="#experience">Experience</a>
              <a className="hover:text-foreground" href="#contact">Contact</a>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section>
        <div className="container relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center md:min-h-[78vh] md:py-28">
          <div className="flex flex-col items-center gap-6">
            <div
              className="flex flex-wrap items-center justify-center gap-4 text-sm uppercase tracking-[0.4em] text-foreground/60 animate-fade-up-blur"
              style={{ animationDelay: "0ms" }}
            >
              <span className="h-2 w-2 rounded-full bg-foreground" />
              Portfolio
            </div>
            <h1
              className="font-display text-[clamp(3rem,10vw,10rem)] leading-none text-foreground animate-fade-up-blur"
              style={{ animationDelay: "120ms" }}
            >
              Lémonade
            </h1>
            <p
              className="max-w-xl text-base text-foreground/70 md:text-lg animate-fade-up-blur"
              style={{ animationDelay: "240ms" }}
            >
              Frontend developer focused on ticketing, booking, and web/mobile product interfaces.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/60 animate-fade-up-blur"
              style={{ animationDelay: "300ms" }}>
              <span>Kandal, Cambodia</span>
              <span className="h-1 w-1 rounded-full bg-foreground/40" />
              <span>Open to new projects</span>
            </div>
            <div
              className="flex flex-wrap items-center justify-center gap-4 animate-fade-up-blur"
              style={{ animationDelay: "360ms" }}
            >
              <Button>Start a Project</Button>
              <Button variant="outline">View Case Studies</Button>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/40 px-5 py-2 text-sm font-semibold uppercase tracking-[0.2em] text-foreground transition hover:border-foreground hover:bg-foreground/10"
                href="#contact"
              >
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
      <section id="about" className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            <div className="font-display text-3xl text-foreground md:text-[100px]">About</div>
            <p className="text-foreground/70">
              I build practical products from idea to delivery, with a focus on frontend quality,
              API integration, and clear user flows for real-world platforms.
            </p>
            <div className="space-y-6">
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  Front End
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg"
                      alt="Next.js"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Next.js
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                      alt="React"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    React
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                      alt="React Native"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    React Native
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
                      alt="Vue JS"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    Vue JS
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"
                      alt="WordPress"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    WordPress
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg"
                      alt="Elementor"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Elementor
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg"
                      alt="TypeScript"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    TypeScript
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg"
                      alt="Tailwind CSS"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Tailwind CSS
                  </Badge>
                </div>
              </div>

              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  Back End (Familiar)
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg"
                      alt="C#"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    C#
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg"
                      alt=".NET"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    .NET
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-plain.svg"
                      alt="Laravel"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Laravel
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg"
                      alt="Python"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Python
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg"
                      alt="Flask"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Flask
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg"
                      alt="Express"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Express
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg"
                      alt="Node.js"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Node.js
                  </Badge>
                </div>
              </div>

              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  Database (Familiar)
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg"
                      alt="MongoDB"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    MongoDB
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg"
                      alt="SQL Server"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    SQL Server
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg"
                      alt="MySQL"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    MySQL
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg"
                      alt="PostgreSQL"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    PostgreSQL
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://avatars.githubusercontent.com/u/74561191?s=200&v=4"
                      alt="Convex"
                      className="h-4 w-4 grayscale rounded-sm dark:invert"
                    />
                    Convex
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg"
                      alt="Prisma"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Prisma
                  </Badge>
                </div>
              </div>

              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  Libraries
                </div>
                <div className="mt-3 flex flex-wrap gap-3">
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg"
                      alt="Redux Toolkit"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    Redux Toolkit
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg"
                      alt="Pinia"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    Pinia
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://avatars.githubusercontent.com/u/45790596?s=200&v=4"
                      alt="Zustand"
                      className="h-4 w-4 grayscale rounded-sm dark:invert"
                    />
                    Zustand
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                      alt="React Query"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    React Query
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg"
                      alt="SWR"
                      className="h-4 w-4 grayscale brightness-0 dark:invert"
                    />
                    SWR
                  </Badge>
                  <Badge tone="dark" className="flex items-center gap-2">
                    <img
                      src="https://ui.shadcn.com/favicon.ico"
                      alt="Shadcn UI"
                      className="h-4 w-4 grayscale dark:invert"
                    />
                    Shadcn UI
                  </Badge>
                </div>
              </div>
            </div>

          </div>
          <Card>
            <CardHeader>
              <CardTitle>Highlights</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm text-foreground/70">
                <li>Shipped production work across ticketing, booking, and e-commerce platforms.</li>
                <li>Built official IU mobile app features with React Native and .NET APIs.</li>
                <li>Delivered full-stack academic systems using Flask and Laravel.</li>
              </ul>
              <div className="mt-6 space-y-4 text-xs uppercase tracking-[0.25em] text-foreground/50">
                <div>
                  <div className="mb-2">Frontend Delivery</div>
                  <div className="h-1.5 w-full rounded-full bg-foreground/10">
                    <div className="h-1.5 w-[88%] rounded-full bg-foreground/60" />
                  </div>
                </div>
                <div>
                  <div className="mb-2">API Integration</div>
                  <div className="h-1.5 w-full rounded-full bg-foreground/10">
                    <div className="h-1.5 w-[82%] rounded-full bg-foreground/60" />
                  </div>
                </div>
                <div>
                  <div className="mb-2">Full-Stack Projects</div>
                  <div className="h-1.5 w-full rounded-full bg-foreground/10">
                    <div className="h-1.5 w-[76%] rounded-full bg-foreground/60" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="section-divider" />

      <section className="container py-16 md:py-24">
        <div className="flex items-center justify-between gap-6">
          <div className="font-display text-3xl text-foreground md:text-[100px]">Featured</div>
          <span className="text-xs uppercase tracking-[0.3em] text-foreground/50">
            Case Studies
          </span>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <Card
              key={project.title}
              className="group relative flex h-full flex-col overflow-hidden border-foreground/10 bg-background/80 shadow-[0_12px_30px_-20px_rgba(15,15,15,0.55)] transition duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-[0_24px_50px_-30px_rgba(15,15,15,0.7)]"
            >
              <div className="relative overflow-hidden rounded-b-2xl">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  className="h-52 w-full object-cover grayscale transition duration-700 group-hover:scale-[1.05] group-hover:grayscale-0"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-70 transition duration-700 group-hover:opacity-90" />
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="mt-3 text-lg">{project.title}</CardTitle>
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  {project.role}
                </p>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-4">
                <p className="text-sm text-foreground/70">{project.summary}</p>
                <div className="text-sm text-foreground">{project.outcome}</div>
                <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                  {project.stack}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      <section className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-8">
            <div className="font-display text-3xl text-foreground md:text-[100px]">Education</div>
            <p className="text-foreground/70 ">
              Bachelor’s degree in Management Information Systems (MIS), SETEC Institute
              (2022–2026).
            </p>
            <p className="text-foreground/70">
              Graduated high school in 2021 from Hun Sen Serey Pheab High School.
            </p>
            <p className="text-foreground/70">
              Completed the General English Program at ACE Australia Center of Education with an
              IELTS band score of 5.5.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Schools</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-foreground/70">
                <div>
                  <div className="text-foreground">SETEC Institute</div>
                  <div>Bachelor’s in MIS (2022–2026)</div>
                </div>
                <div>
                  <div className="text-foreground">Hun Sen Serey Pheab High School</div>
                  <div>High school graduate (2021)</div>
                </div>
                <div>
                  <div className="text-foreground">ACE Australia Center of Education</div>
                  <div>General English Program, IELTS 5.5</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <div className="section-divider" />

      <section id="work" className="container py-16 md:py-24">
        <div className="flex items-center justify-between gap-6">
          <div className="font-display text-3xl text-foreground md:text-[100px]">Projects</div>
          <Button variant="ghost">All Projects</Button>
        </div>
        <div className="mt-12 space-y-8">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
              Academic & Personal Projects
            </div>
            <div className="mt-4 grid gap-6 md:grid-cols-3">
              {schoolProjects.map((project) => (
                <Card
                  key={project.title}
                  className="group relative flex h-full flex-col overflow-hidden border-foreground/10 bg-background/80 shadow-[0_12px_30px_-20px_rgba(15,15,15,0.55)] transition duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-[0_24px_50px_-30px_rgba(15,15,15,0.7)]"
                >
                  <div className="relative overflow-hidden rounded-b-2xl">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-48 w-full object-cover grayscale transition duration-700 group-hover:scale-[1.05] group-hover:grayscale-0"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-70 transition duration-700 group-hover:opacity-90" />
                    <div className="absolute left-4 top-4 rounded-full border border-foreground/20 bg-background/80 px-3 py-1 text-[0.6rem] uppercase tracking-[0.35em] text-foreground/70 backdrop-blur">
                      Academic
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="mt-3 text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="text-sm text-foreground/70">{project.description}</p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <span className="min-w-0 text-[0.6rem] uppercase tracking-[0.35em] text-foreground/50 break-words">
                        {project.meta}
                      </span>
                      <span className="w-fit shrink-0 rounded-full border border-foreground/15 px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-foreground/60">
                        Case Study
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
              Work Projects
            </div>
            <div className="mt-4 grid gap-6 md:grid-cols-3">
              {workProjects.map((project) => (
                <Card
                  key={project.title}
                  className="group relative flex h-full flex-col overflow-hidden border-foreground/10 bg-background/80 shadow-[0_12px_30px_-20px_rgba(15,15,15,0.55)] transition duration-500 hover:-translate-y-1 hover:border-foreground/30 hover:shadow-[0_24px_50px_-30px_rgba(15,15,15,0.7)]"
                >
                  <div className="relative overflow-hidden rounded-b-2xl">
                    <img
                      src={project.image}
                      alt={`${project.title} preview`}
                      className="h-48 w-full object-cover grayscale transition duration-700 group-hover:scale-[1.05] group-hover:grayscale-0"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-70 transition duration-700 group-hover:opacity-90" />
                    <div className="absolute left-4 top-4 rounded-full border border-foreground/20 bg-background/80 px-3 py-1 text-[0.6rem] uppercase tracking-[0.35em] text-foreground/70 backdrop-blur">
                      Client
                    </div>
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="mt-3 text-lg">{project.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col">
                    <p className="text-sm text-foreground/70">{project.description}</p>
                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <span className="min-w-0 text-[0.6rem] uppercase tracking-[0.35em] text-foreground/50 break-words">
                        {project.meta}
                      </span>
                      <span className="w-fit shrink-0 rounded-full border border-foreground/15 px-3 py-1 text-[0.6rem] uppercase tracking-[0.3em] text-foreground/60">
                        Case Study
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section id="experience" className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="min-w-0 space-y-8">
            <div className="font-display text-3xl text-foreground md:text-[100px]">Experience</div>
            <p className="text-foreground/70">
              Experience delivering production products at IU and Wonderpass, with a focus on
              frontend quality and reliable user flows.
            </p>
            <div className="space-y-4">
              {experience.map((item) => (
                <div key={item.company} className="rounded-3xl border border-foreground/10 p-6">
                  <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div className="text-lg text-foreground">{item.company}</div>
                    <div className="text-xs uppercase tracking-[0.3em] text-foreground/50 md:text-right">
                      {item.period}
                    </div>
                  </div>
                  <div className="mt-2 text-sm text-foreground/70">{item.role}</div>
                  <div className="mt-3 text-sm text-foreground/70">{item.detail}</div>
                </div>
              ))}
            </div>
          </div>
          <Card className="min-w-0">
            <CardHeader>
              <CardTitle>Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {metrics.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-foreground/10 p-6">
                  <div className="text-2xl text-foreground">{metric.value}</div>
                  <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                    {metric.label}
                  </div>
                  <div className="mt-2 text-sm text-foreground/70">{metric.detail}</div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm text-foreground/70">
                {services.map((service) => (
                  <p key={service}>{service}</p>
                ))}
              </div>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">Process</h2>
            <p className="text-foreground/70">
              A practical process for building usable products from planning to release.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {process.map((item) => (
                <Card key={item.step} className="border-border">
                  <CardHeader>
                    <CardTitle>
                      <span className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                        {item.step}
                      </span>
                      <span className="mt-2 block text-lg text-foreground">{item.title}</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>{item.detail}</CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">Testimonials</h2>
            <p className="text-foreground/70">
              Feedback style based on project collaboration and delivery outcomes.
            </p>
          </div>
          <div className="space-y-4">
            {testimonials.map((item) => (
              <Card key={item.name}>
                <CardContent className="space-y-4 pt-6">
                  <p className="text-sm text-foreground/70">“{item.quote}”</p>
                  <div className="text-xs uppercase tracking-[0.3em] text-foreground/50">
                    {item.name} · {item.role}, {item.company}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      <section id="contact" className="container py-16 md:py-24">
        <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div className="space-y-6">
            <h2 className="font-display text-3xl text-foreground md:text-4xl">Let&apos;s build your next story.</h2>
            <p className="text-foreground/70">
              Open to frontend developer opportunities. Share your project brief and I can help
              plan and build the right solution.
            </p>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Email</p>
                <p className="text-sm text-foreground">rith.sombo.22@gmail.com</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Location</p>
                <p className="text-sm text-foreground">Kandal, Cambodia</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/50">Social</p>
                <div className="flex flex-wrap gap-3 text-sm text-foreground/70">
                  <span>GitHub</span>
                  <span>LinkedIn</span>
                  <span>Dribbble</span>
                </div>
              </div>
              <Button className="w-fit">Schedule Intro</Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
