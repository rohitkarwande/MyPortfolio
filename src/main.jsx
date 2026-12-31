import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUp,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileUser,
  Github,
  Globe2,
  Images,
  Layers,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  Terminal,
  X
} from 'lucide-react';
import './styles.css';

const freelanceProjects = [
  {
    number: '01',
    name: 'Industrial Temperature Monitoring System',
    year: '2026',
    description:
      'Developed a desktop application using Electron, React, and TypeScript for real-time monitoring and visualization of temperature readings from 32+ industrial sensors via Modbus TCP communication.',
    stack: ['Electron', 'React', 'TypeScript', 'Modbus TCP'],
    accent: 'amber',
    images: [
      {
        src: '/projects/industrial-temp-monitoring/01-live-monitoring.jpg',
        caption: 'Live Monitoring — Phase Electrical Currents, Timer & Dimmer Controls'
      },
      {
        src: '/projects/industrial-temp-monitoring/02-temperature-points.jpg',
        caption: 'Dashboard — 48 Active Temperature Points (TEMP_1..TEMP_48)'
      },
      {
        src: '/projects/industrial-temp-monitoring/03-trend-curves-logs.jpg',
        caption: 'Temperature Rise Trend Curves (°C) & Periodic Report Log Table'
      },
      {
        src: '/projects/industrial-temp-monitoring/04-step1-customer.jpg',
        caption: 'Configure New Test — Step 1: Customer Details'
      },
      {
        src: '/projects/industrial-temp-monitoring/05-step2-equipment.jpg',
        caption: 'Configure New Test — Step 2: Equipment Details'
      },
      {
        src: '/projects/industrial-temp-monitoring/06-step3-specification.jpg',
        caption: 'Configure New Test — Step 3: Test Specification & Operating Parameters'
      },
      {
        src: '/projects/industrial-temp-monitoring/07-step4-test-object.jpg',
        caption: 'Configure New Test — Step 4: Test Object Details'
      },
      {
        src: '/projects/industrial-temp-monitoring/08-configuration-review.jpg',
        caption: 'Test Configuration Review — Read-Only Preview'
      }
    ]
  },
  {
    number: '02',
    name: 'Electronic Load Monitoring & Control Application',
    year: '2026',
    description:
      'Built a desktop application to control and monitor programmable electronic loads via RS485 Modbus RTU, featuring real-time voltage and current monitoring, live graphs, configurable test sequences, SQLite-based test logging, and automated PDF report generation.',
    stack: ['Electron', 'React', 'TypeScript', 'RS485 Modbus RTU', 'SQLite'],
    accent: 'emerald',
    images: [
      {
        src: '/projects/electronic-load-monitoring/01-control-dashboard.jpg',
        caption: 'Control Dashboard — Real-Time V-I Telemetry Trend Graph & Load Setpoints'
      },
      {
        src: '/projects/electronic-load-monitoring/02-session-history.jpg',
        caption: 'Test Session History & Automated PDF Report Generator'
      },
      {
        src: '/projects/electronic-load-monitoring/03-pdf-report-preview.jpg',
        caption: 'SCADA Test Report & Telemetry Summary Preview'
      }
    ]
  },
  {
    number: '03',
    name: 'Cosmetic Distributors Discovery Platform',
    year: '2026',
    description:
      'Built a custom lead-finding platform for a cosmetics manufacturer to discover and map local cosmetic shops and salons across districts, providing verified contact details, territory mapping, and client tracking to expand their retail distribution network.',
    stack: ['React', 'Node.js', 'Mapping APIs', 'Client Tracking'],
    accent: 'cyan',
    images: [
      {
        src: '/projects/cosmetic-distributors/01-search-portal.png',
        caption: 'CosmeticSupply Portal — Live B2B Distributor & Wholesaler Search'
      },
      {
        src: '/projects/cosmetic-distributors/02-results-filters.png',
        caption: 'Search Analytics — Store Counts, Category Breakdown & Multi-Criteria Filters'
      },
      {
        src: '/projects/cosmetic-distributors/03-leads-table.png',
        caption: 'Verified Leads & Clients Directory with WhatsApp Campaign & Bulk Forward'
      },
      {
        src: '/projects/cosmetic-distributors/04-client-network-map.jpg',
        caption: 'Owner Client Map — District-Wise Territory & Client Network Mapping'
      }
    ]
  }
];

const projects = [
  {
    number: '01',
    name: "Dr's Kart",
    type: 'B2B Healthcare Marketplace',
    year: '2026',
    description:
      'A full-stack B2B healthcare marketplace featuring role-based dashboards, vendor onboarding, and KYC verification across 12+ equipment categories. Designed optimized PostgreSQL queries and multi-criteria search filters, secured REST APIs with JWT authentication and rate limiting, and implemented real-time in-app messaging with Socket.IO and TanStack Query.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'TanStack Query'],
    link: 'https://drskart.tech',
    github: 'https://github.com/rohitkarwande/DkartMain',
    accent: 'indigo',
    images: [
      {
        src: '/projects/drskart/01-marketplace-hero.jpg',
        caption: 'Marketplace Home — Featured Medical Equipment & Verified Brands'
      },
      {
        src: '/projects/drskart/02-categories-listings.jpg',
        caption: 'Browse by Category & Latest Equipment Listings'
      },
      {
        src: '/projects/drskart/03-auth-login.jpg',
        caption: 'Authentication Portal — Email, Phone & Google OAuth Login'
      },
      {
        src: '/projects/drskart/04-dashboard-overview.jpg',
        caption: 'Role-Based Dashboard — Listings, Views, Clicks & Banner Analytics'
      },
      {
        src: '/projects/drskart/05-list-equipment.jpg',
        caption: 'Seller Onboarding — 5-Step Equipment Listing Wizard'
      },
      {
        src: '/projects/drskart/06-inquiries.png',
        caption: 'Inquiries Management — Incoming Buyer Leads & Seller Requests'
      },
      {
        src: '/projects/drskart/07-realtime-chat.png',
        caption: 'Real-Time In-App Chat (Socket.IO) & Lock Deal Negotiation'
      },
      {
        src: '/projects/drskart/08-book-service.png',
        caption: 'Equipment Service Booking — Maintenance, Calibration & Repair'
      }
    ]
  },
  {
    number: '02',
    name: 'VahanGati',
    type: 'Traffic Signal Automation',
    year: '2025',
    description:
      'An AI-based traffic management system that uses computer vision to detect, classify, and count vehicles across a four-way intersection. It dynamically adjusts traffic signal timings based on vehicle density and type to improve traffic flow. The system also features a real-time web dashboard for monitoring traffic conditions, tracking signal timings, and managing emergency vehicle priority.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Flask', 'Socket.IO'],
    accent: 'emerald',
    images: [
      {
        src: '/projects/vahangati/01-traffic-dashboard.jpg',
        caption: 'Smart Traffic Control System — Four-Way Intersection View & Live Traffic Volume'
      },
      {
        src: '/projects/vahangati/02-vehicle-detection.jpg',
        caption: 'YOLOv8 Four-Way Vehicle Detection & Density Counting Snapshot'
      }
    ]
  },
  {
    number: '03',
    name: 'VittaDrishti',
    type: 'FinTech Platform',
    year: '2026',
    description:
      'VittaDrishti is an AI-powered financial platform that integrates market data, financial analysis, and intelligent data processing into a unified web application. It focuses on making financial information easier to explore and understand through interactive visualizations, AI-assisted research, and data-driven analysis.',
    stack: ['React', 'FastAPI', 'Python', 'RAG', 'PyPortfolioOpt'],
    accent: 'cyan',
    images: [
      {
        src: '/projects/vittadrishti/01-dashboard.jpg',
        caption: 'VittaDrishti Intelligence Dashboard — Live Market Pulse & Intraday Stream'
      },
      {
        src: '/projects/vittadrishti/02-market-intelligence.jpg',
        caption: 'Market Intelligence — Deep Context Synthesis Terminal & Stock Analyzer'
      },
      {
        src: '/projects/vittadrishti/03-news-feed.jpg',
        caption: 'Market News Feed — Real-Time Sentiment Analysis & Global Narrative'
      },
      {
        src: '/projects/vittadrishti/04-ai-assistant.jpg',
        caption: 'AI Intelligence Assistant — RAG-Powered Financial Research Chat'
      }
    ]
  }
];

const skills = [
  { title: 'Languages', icon: Code2, items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'SQL'] },
  {
    title: 'Frameworks & Libraries',
    icon: Globe2,
    items: ['React', 'Node.js', 'Express.js', 'Flask', 'Electron', 'REST APIs', 'Socket.IO', 'TanStack Query', 'OpenCV', 'YOLOv8']
  },
  {
    title: 'Databases & Tools',
    icon: Database,
    items: ['PostgreSQL', 'SQLite', 'Redis', 'MongoDB', 'Git', 'Docker', 'Postman']
  },
  {
    title: 'Hardware & Protocols',
    icon: Cpu,
    items: ['Modbus TCP', 'RS485 Modbus RTU']
  },
  {
    title: 'Infrastructure & Cloud',
    icon: Terminal,
    items: ['Servers', 'Storage', 'Virtualization', 'Cloud Computing']
  },
  {
    title: 'Core Concepts',
    icon: Layers,
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Computer Networks']
  }
];

const experiences = [
  {
    date: 'APR 2026 — PRESENT',
    role: 'Associate Trainee (Remote)',
    org: 'Azyntrex Pvt. Ltd.',
    description:
      'Developing features for a B2B marketplace using React, TypeScript, Node.js, and Express. Designed PostgreSQL database structures and built secure RESTful APIs for user authentication, product listings, and search filtering.'
  },
  {
    date: 'AUG 2026 — PRESENT',
    role: 'Freelance Software Developer',
    org: 'Independent',
    description:
      'Developing custom software solutions across web, mobile, and desktop platforms, including hardware-software integration. Working directly with clients to understand their needs and build practical software solutions, from business applications and platforms to industrial monitoring and automation systems.'
  },
  {
    date: 'APR 2026 — JUL 2026',
    role: 'Full Stack Developer Intern',
    org: 'TIES',
    description:
      'Contributed to the development and enhancement of a full-stack web application by implementing a bulk data upload module. Worked on frontend and backend integration, improving application functionality, supporting efficient data handling, and ensuring a smooth and user-friendly experience through responsive interface development.'
  },
  {
    date: 'STUDENT LEADERSHIP',
    role: 'Organising Head',
    org: 'CSI VIT',
    description:
      'Contributing to publicity and the planning and execution of technical and non-technical student events, including TechChase, JOSH and Imperia.'
  }
];

const educationItems = [
  {
    year: 'AUG 2023 — PRESENT',
    title: 'Bachelor of Engineering in Computer Engineering',
    institution: 'Viva Institute of Technology (Mumbai University)',
    description: 'CGPA: 8.18 / 10 · Mumbai, India'
  },
  {
    year: 'JUNE 2021 — FEB 2023',
    title: 'Higher Secondary Certificate (HSC)',
    institution: 'Vartak College (MSBSHSE)',
    description: 'Mumbai, India'
  }
];

const achievementItems = [
  {
    year: '2025 — 2026',
    title: 'Aavishkar Finalist — Top 4% at Mumbai University',
    description:
      'Selected as one of the Top 17 research projects across 428 teams in Mumbai University and reached the Final Zonal Podium Round with the VahanGati project.'
  },
  {
    year: '2026',
    title: 'Smart India Hackathon Winner (Institute Level)',
    description:
      'Secured 1st Position in the Internal Smart India Hackathon at Viva Institute of Technology as team leader.'
  },
  {
    year: '2024 — PRESENT',
    title: 'NSS Volunteer · Community Service',
    description:
      'Dedicated 120+ hours to community welfare at Viva Institute of Technology, including blood donation camps, cleanliness drives, and rural upliftment programs.'
  }
];

function WhatsAppIcon({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [gallery, setGallery] = useState(null);
  const [cardOffset, setCardOffset] = useState({ x: 0, rot: 0 });
  const fullHeadline = "I'm Rohit Karwande.";
  const [typedCount, setTypedCount] = useState(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return fullHeadline.length;
    }
    return 0;
  });
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f4f7f5' : '#08090d');
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    if (!gallery) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setGallery(null);
      } else if (e.key === 'ArrowRight') {
        setGallery((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.project.images.length } : null
        );
      } else if (e.key === 'ArrowLeft') {
        setGallery((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.project.images.length) % prev.project.images.length
              }
            : null
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [gallery]);

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    setCardOffset({
      x: normX * 28,
      rot: normX * 6
    });
  };

  const handleCardMouseLeave = () => {
    setCardOffset({ x: 0, rot: 0 });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typedCount >= fullHeadline.length) return undefined;
    const timer = setTimeout(() => {
      setTypedCount((prev) => prev + 1);
    }, 22);
    return () => clearTimeout(timer);
  }, [typedCount, fullHeadline.length]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-root" id="top">
      <header className="topbar-wrap">
        <div className="container topbar">
          <a className="wordmark" href="#top" onClick={closeMenu}>
            Rohit Karwande<span className="accent-dot">.</span>
          </a>

          <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Primary navigation">
            {[
              ['About', '#about'],
              ['Experience', '#experience'],
              ['Freelance', '#freelance'],
              ['Projects', '#projects'],
              ['Skills', '#skills'],
              ['Contact', '#contact']
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
          </nav>

          <div className="topbar-right">
            <a
              className="resume-btn"
              href="/Rohit_Karwande_Resume.pdf"
              download="Rohit_Karwande_Resume.pdf"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
            <button
              className="theme-toggle"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              onClick={toggleTheme}
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="menu-toggle"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero container">
          <div className="hero-grid">
            <div className="hero-left">
              <div className="hero-kicker">
                <span className="eyebrow-line" />
                <span>SOFTWARE DEVELOPER</span>
                <span className="kicker-separator">/</span>
                <span>FREELANCER</span>
              </div>

              <h1>
                {fullHeadline.slice(0, Math.min(typedCount, 18))}
                {typedCount > 18 && <span className="accent-dot">.</span>}
                <span
                  className={
                    typedCount >= fullHeadline.length
                      ? 'typing-cursor typing-cursor-done'
                      : 'typing-cursor'
                  }
                  aria-hidden="true"
                />
              </h1>

              <p className="hero-intro">
                I&apos;m a <strong>Computer Engineering student and freelance software developer</strong>{' '}
                who enjoys building things from scratch. I use AI to help me build products faster,
                but I also focus on understanding the logic behind the code and how things actually
                work. I enjoy turning business needs into software solutions that solve real
                problems and help businesses grow.
              </p>
            </div>

            <div
              className="hero-id-wrap"
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              style={{
                transform: `translateX(${cardOffset.x}px) rotate(${cardOffset.rot}deg)`
              }}
            >
              <div className="id-lanyard" aria-hidden="true">
                <div className="id-strap" />
                <div className="id-clip" />
              </div>

              <div className="id-card">
                <div className="id-slot" aria-hidden="true" />

                <div className="id-card-header">
                  <div className="id-brand">
                    <span className="id-brand-name">ROHIT KARWANDE</span>
                  </div>
                  <div className="id-monogram-cell">
                    <span>RK.</span>
                  </div>
                </div>

                <div className="id-avatar-box">
                  <img
                    className="id-avatar-img"
                    src="/rohit.jpg"
                    alt="Rohit Karwande"
                  />
                  <div className="id-avatar-fade" aria-hidden="true" />
                </div>

                <div className="id-identity">
                  <p className="id-name">Rohit Karwande</p>
                  <p className="id-title">Software Developer &amp; Freelancer</p>
                </div>

                <div className="id-card-footer">
                  <span className="id-serial">RK-001</span>
                  <div className="id-barcode" aria-hidden="true">
                    {[1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2].map((w, i) => (
                      <span key={i} style={{ width: `${w}px` }} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="hatched-divider" aria-hidden="true" />

        <section className="section-block" id="about">
          <div className="container split-grid">
            <div className="section-heading reveal">
              <span className="section-index">01 / ABOUT</span>
              <h2>
                A little about <span className="accent-italic">what I do.</span>
              </h2>
            </div>

            <div className="about-copy reveal">
              <p className="lead-copy">
                I like solving problems, understanding the logic, and building things from scratch.
              </p>
              <p>
                I&apos;m pursuing Computer Engineering at Viva Institute of Technology, Mumbai
                University. Alongside my studies, I work as an Associate Trainee at Azyntrex Pvt.
                Ltd. and take on freelance software projects for businesses and industrial clients.
              </p>

              <div className="social-row">
                <a
                  className="social-btn"
                  href="https://github.com/rohitkarwande"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github size={17} />
                  <span>GitHub</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  className="social-btn"
                  href="https://www.linkedin.com/in/rohit-karwande-880676265/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={17} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  className="social-btn"
                  href="/Rohit_Karwande_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                >
                  <FileUser size={17} />
                  <span>Resume</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-alt" id="experience">
          <div className="container split-grid">
            <div className="section-heading reveal">
              <span className="section-index">02 / EXPERIENCE</span>
              <h2>
                Where I&apos;ve <span className="accent-italic">been building.</span>
              </h2>
            </div>

            <div className="timeline reveal">
              {experiences.map((exp) => (
                <article className="timeline-card" key={exp.role}>
                  <div className="timeline-date">{exp.date}</div>
                  <h3>
                    {exp.role}
                    {exp.org && <span className="org-name"> · {exp.org}</span>}
                  </h3>
                  <p>{exp.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block" id="freelance">
          <div className="container">
            <div className="projects-header reveal">
              <div className="section-heading">
                <span className="section-index freelance-index">03 / FREELANCE PROJECTS</span>
                <h2>
                  Software built for <span className="accent-italic">real clients.</span>
                </h2>
                <p className="section-sub">
                  Custom desktop and web software built for clients.
                </p>
              </div>
            </div>

            <div className="freelance-grid">
              {freelanceProjects.map((project) => (
                <article
                  className={`project-card accent-${project.accent} reveal`}
                  key={project.number}
                >
                  <div className="project-card-top">
                    <span className="project-number">{project.number}</span>
                    <span className="project-year">{project.year}</span>
                  </div>

                  {project.images?.length > 0 && (
                    <button
                      type="button"
                      className="project-preview"
                      onClick={() => setGallery({ project, index: 0 })}
                      aria-label={`View ${project.name} screenshots`}
                    >
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].caption || project.name}
                        loading="lazy"
                      />
                      <span className="project-preview-badge">
                        <Images size={13} />
                        <span>
                          {project.images.length}{' '}
                          {project.images.length === 1 ? 'Image' : 'Images'}
                        </span>
                      </span>
                    </button>
                  )}

                  <h3>{project.name}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="tag-list">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {project.images?.length > 0 && (
                    <div className="project-foot">
                      <div className="project-links">
                        <button
                          type="button"
                          className="project-gallery-btn"
                          onClick={() => setGallery({ project, index: 0 })}
                        >
                          <Images size={15} />
                          <span>
                            View {project.images.length === 1 ? 'Image' : `Images (${project.images.length})`}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>

            <div className="freelance-cta-banner reveal">
              <div>
                <h3>Have a custom software or hardware-integration project in mind?</h3>
                <p>
                  I partner with businesses and manufacturers to build reliable desktop tools,
                  dashboards, and web applications.
                </p>
              </div>
              <a
                className="btn-primary"
                href="https://wa.me/919021216657"
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={17} />
                <span>Discuss a Freelance Project</span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </section>

        <section className="section-block section-alt" id="projects">
          <div className="container">
            <div className="projects-header reveal">
              <div className="section-heading">
                <span className="section-index">04 / PROJECTS</span>
                <h2>
                  Products &amp; <span className="accent-italic">engineering builds.</span>
                </h2>
              </div>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className={`project-card accent-${project.accent} reveal`}
                  key={project.number}
                >
                  <div className="project-card-top">
                    <span className="project-number">{project.number}</span>
                    <div className="project-meta-badges">
                      <span className="project-type">{project.type}</span>
                      <span className="project-year">{project.year}</span>
                    </div>
                  </div>

                  {project.images?.length > 0 && (
                    <button
                      type="button"
                      className="project-preview"
                      onClick={() => setGallery({ project, index: 0 })}
                      aria-label={`View ${project.name} screenshots`}
                    >
                      <img
                        src={project.images[0].src}
                        alt={project.images[0].caption || project.name}
                        loading="lazy"
                      />
                      <span className="project-preview-badge">
                        <Images size={13} />
                        <span>
                          {project.images.length}{' '}
                          {project.images.length === 1 ? 'Image' : 'Images'}
                        </span>
                      </span>
                    </button>
                  )}

                  <h3>{project.name}</h3>
                  <p className="project-desc">{project.description}</p>

                  <div className="tag-list">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  {(project.link || project.github || project.images?.length > 0) && (
                    <div className="project-foot">
                      <div className="project-links">
                        {project.images?.length > 0 && (
                          <button
                            type="button"
                            className="project-gallery-btn"
                            onClick={() => setGallery({ project, index: 0 })}
                          >
                            <Images size={15} />
                            <span>
                              View {project.images.length === 1 ? 'Image' : `Images (${project.images.length})`}
                            </span>
                          </button>
                        )}
                        {project.link && (
                          <a href={project.link} target="_blank" rel="noreferrer">
                            <span>Live project</span>
                            <ExternalLink size={15} />
                          </a>
                        )}
                        {project.github && (
                          <a href={project.github} target="_blank" rel="noreferrer">
                            <span>Source code</span>
                            <Github size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block" id="skills">
          <div className="container">
            <div className="projects-header reveal">
              <div className="section-heading">
                <span className="section-index">05 / TOOLKIT</span>
                <h2>
                  Tools of <span className="accent-italic">the trade.</span>
                </h2>
              </div>
            </div>

            <div className="skills-grid reveal">
              {skills.map((group) => {
                const Icon = group.icon;
                return (
                  <div className="skill-card" key={group.title}>
                    <div className="skill-card-head">
                      <span className="skill-icon">
                        <Icon size={18} />
                      </span>
                      <h3>{group.title}</h3>
                    </div>
                    <div className="skill-items">
                      {group.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section-block section-alt" id="education">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-index">06 / EDUCATION</span>
              <h2>
                Academic <span className="accent-italic">foundation.</span>
              </h2>
            </div>

            <div className="two-col-grid reveal">
              {educationItems.map((item) => (
                <article className="education-card" key={item.title}>
                  <div className="education-card-top">
                    <span className="education-year">{item.year}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p className="education-institution">{item.institution}</p>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-block" id="achievements">
          <div className="container">
            <div className="section-heading reveal">
              <span className="section-index">07 / ACHIEVEMENTS</span>
              <h2>
                Competitions &amp; <span className="accent-italic">recognition.</span>
              </h2>
            </div>

            <div className="three-col-grid reveal">
              {achievementItems.map((item) => (
                <article className="achievement-card" key={item.title}>
                  <div className="education-card-top">
                    {item.year ? <span className="education-year">{item.year}</span> : <span />}
                    <Award size={18} className="education-icon" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section section-alt" id="contact">
          <div className="container">
            <div className="contact-card reveal">
              <span className="section-index">08 / GET IN TOUCH</span>
              <p className="contact-overline">NEED A FREELANCE DEVELOPER OR HAVE AN IDEA?</p>
              <h2>
                Let&apos;s make <span className="accent-highlight">it happen.</span>
              </h2>
              <p className="contact-sub">
                Available for freelance projects, internships, and full-time engineering
                opportunities.
              </p>

              <div className="contact-actions">
                <a className="contact-email-btn" href="mailto:rohitkarwande82@gmail.com">
                  <Mail size={19} />
                  <span>rohitkarwande82@gmail.com</span>
                  <ArrowUpRight size={19} />
                </a>

                <div className="social-row">
                  <a
                    className="social-btn"
                    href="https://wa.me/919021216657"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <WhatsAppIcon size={17} />
                    <span>WhatsApp</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    className="social-btn"
                    href="https://github.com/rohitkarwande"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Github size={17} />
                    <span>GitHub</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <a
                    className="social-btn"
                    href="https://www.linkedin.com/in/rohit-karwande-880676265/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Linkedin size={17} />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer-wrap">
        <div className="container footer">
          <a className="wordmark" href="#top">
            Rohit Karwande<span className="accent-dot">.</span>
          </a>
          <div className="footer-links">
            <a href="mailto:rohitkarwande82@gmail.com">
              <Mail size={15} />
              <span>rohitkarwande82@gmail.com</span>
            </a>
            <a href="https://github.com/rohitkarwande" target="_blank" rel="noreferrer">
              <Github size={15} />
              <span>GitHub</span>
            </a>
            <a
              href="https://www.linkedin.com/in/rohit-karwande-880676265/"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={15} />
              <span>LinkedIn</span>
            </a>
          </div>
          <a className="back-to-top" href="#top">
            <span>BACK TO TOP</span>
            <ArrowUp size={15} />
          </a>
        </div>
      </footer>

      {gallery && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${gallery.project.name} screenshots`}
          onClick={() => setGallery(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-header">
              <div className="lightbox-title-wrap">
                <span className="lightbox-counter">
                  {gallery.index + 1} / {gallery.project.images.length}
                </span>
                <h3>{gallery.project.name}</h3>
              </div>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setGallery(null)}
                aria-label="Close gallery"
              >
                <X size={20} />
              </button>
            </div>

            <div className="lightbox-stage">
              {gallery.project.images.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  onClick={() =>
                    setGallery((prev) => ({
                      ...prev,
                      index:
                        (prev.index - 1 + prev.project.images.length) %
                        prev.project.images.length
                    }))
                  }
                  aria-label="Previous screenshot"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              <img
                src={gallery.project.images[gallery.index].src}
                alt={gallery.project.images[gallery.index].caption || gallery.project.name}
              />

              {gallery.project.images.length > 1 && (
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  onClick={() =>
                    setGallery((prev) => ({
                      ...prev,
                      index: (prev.index + 1) % prev.project.images.length
                    }))
                  }
                  aria-label="Next screenshot"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            {gallery.project.images[gallery.index].caption && (
              <p className="lightbox-caption">{gallery.project.images[gallery.index].caption}</p>
            )}

            {gallery.project.images.length > 1 && (
              <div className="lightbox-thumbs">
                {gallery.project.images.map((img, idx) => (
                  <button
                    type="button"
                    key={img.src}
                    className={`lightbox-thumb ${idx === gallery.index ? 'active' : ''}`}
                    onClick={() => setGallery((prev) => ({ ...prev, index: idx }))}
                    aria-label={`View screenshot ${idx + 1}`}
                  >
                    <img src={img.src} alt={img.caption || `Screenshot ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
