import { createElement, useEffect, useState, type ReactNode } from "react"

const projects = [
  {
    number: "01",
    title: "Mosaic",
    subtitle: "Making media tracking worth the effort",
    description:
      "An end-to-end research and design project exploring how people organize, reflect on, and engage with media across formats.",
    methods: ["Interviews", "Usability testing", "Iterative design"],
    sample: "N=13",
    outcome: "94.5",
    outcomeLabel: "mean SUS score",
    accent: "green",
    visual: "mosaic",
    snapshot: "/projects/mosaic-onboarding.png",
    href: "/work/mosaic",
    status: "View case study",
  },
  {
    number: "02",
    title: "Waypoints",
    subtitle: "Turning local photography into a reason to explore",
    description:
      "A location-based photography concept shaped through moderated usability testing and iterative prototyping.",
    methods: ["Concept testing", "Usability testing", "Prototyping"],
    sample: "n=2",
    outcome: "3/3",
    outcomeLabel: "tasks completed by both",
    accent: "green",
    visual: "waypoints",
    snapshot: "/projects/waypoints-map.webp",
    href: "/work/waypoints",
    status: "View case study",
  },
  {
    number: "03",
    title: "Brave Space Alliance",
    subtitle: "Finding the break in a critical volunteer journey",
    description:
      "A moderated usability evaluation of volunteer, donation, and support-group flows for a Chicago-based LGBTQ+ organization.",
    methods: ["Usability testing", "Moderation", "Affinity mapping"],
    sample: "n=5",
    outcome: "0% → issue isolated",
    outcomeLabel: "volunteer task success",
    accent: "blue",
    visual: "flow",
    snapshot: "/projects/brave-volunteer.png",
    href: "/work/brave-space-alliance",
    status: "View case study",
  },
]

function Text({
  as = "p",
  children,
  className = "",
  id,
}: {
  as?: "h1" | "h2" | "h3" | "p" | "span" | "strong"
  children: ReactNode
  className?: string
  id?: string
}) {
  return createElement(as, { className, id }, children)
}

function Link({
  href,
  children,
  className = "",
  download,
  ariaLabel,
  ariaHaspopup,
  ariaCurrent,
  target,
  rel,
  onClick,
}: {
  href: string
  children: ReactNode
  className?: string
  download?: boolean
  ariaLabel?: string
  ariaHaspopup?: "true"
  ariaCurrent?: "page" | "location"
  target?: "_blank"
  rel?: string
  onClick?: () => void
}) {
  return createElement(
    "a",
    {
      href,
      className,
      download,
      "aria-label": ariaLabel,
      "aria-haspopup": ariaHaspopup,
      "aria-current": ariaCurrent,
      target,
      rel,
      onClick,
    },
    children,
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  )
}

function MenuIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      className={isOpen ? "is-open" : ""}
      viewBox="0 0 20 20"
      aria-hidden="true"
    >
      <path className="menu-line menu-line-top" d="M3 5h14" />
      <path className="menu-line menu-line-middle" d="M3 10h14" />
      <path className="menu-line menu-line-bottom" d="M3 15h14" />
    </svg>
  )
}

function ExpandableImage({
  src,
  alt,
  onOpen,
  className = "",
  buttonClassName = "",
}: {
  src: string
  alt: string
  onOpen: () => void
  className?: string
  buttonClassName?: string
}) {
  return (
    <button
      type="button"
      className={buttonClassName}
      onClick={onOpen}
      aria-label={`View larger image: ${alt}`}
    >
      <img className={className} src={src} alt={alt} />
    </button>
  )
}

function ProjectVisual({ type }: { type: string }) {
  if (type === "flow") {
    return (
      <div
        className="flow-visual"
        role="img"
        aria-label="Simplified usability task flow"
      >
        <div className="flow-node flow-start">Homepage</div>
        <div className="flow-line" />
        <div className="flow-node flow-break">Volunteer</div>
        <div className="flow-line dashed" />
        <div className="flow-node flow-end">Sign-up</div>
        <div className="annotation">unclear label</div>
      </div>
    )
  }

  if (type === "tree") {
    return (
      <div
        className="tree-visual"
        role="img"
        aria-label="Simplified information architecture tree"
      >
        <div className="tree-root">Visit</div>
        <div className="tree-branch" />
        <div className="tree-row">
          <div>Tickets</div>
          <div>Exhibits</div>
          <div>Plan</div>
        </div>
        <div className="tree-note">2× task success</div>
      </div>
    )
  }

  return (
    <div
      className="photo-visual"
      role="img"
      aria-label="Mobile photography behavior sequence"
    >
      <div className="phone phone-one">
        <span>01</span>
      </div>
      <div className="phone phone-two">
        <span>07</span>
      </div>
      <div className="phone phone-three">
        <span>15</span>
      </div>
      <div className="photo-path" />
      <div className="photo-note">capture → review → retry</div>
    </div>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const caseSlug = path.startsWith("/work/") ? path.split("/")[2] : ""
  const isCasePage = Boolean(caseSlug)
  const isResumePage = path === "/resume"
  const isInnerPage = isCasePage || isResumePage
  const homePrefix = isInnerPage ? "/" : ""
  const [isBackCompact, setIsBackCompact] = useState(false)
  const [activeNav, setActiveNav] = useState(
    isCasePage ? "work" : isResumePage ? "resume" : "home",
  )
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [lightboxImage, setLightboxImage] = useState<{
    src: string
    alt: string
  } | null>(null)

  useEffect(() => {
    const caseTitles: Record<string, string> = {
      mosaic: "Mosaic Case Study",
      "brave-space-alliance": "Brave Space Alliance Case Study",
      waypoints: "Waypoints Case Study",
    }

    document.title = isResumePage
      ? "Résumé | Brendon Keo"
      : caseTitles[caseSlug]
        ? `${caseTitles[caseSlug]} | Brendon Keo`
        : "Brendon Keo | UX Researcher"
  }, [caseSlug, isResumePage])

  useEffect(() => {
    if (!lightboxImage) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxImage(null)
    }

    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", closeOnEscape)
    }
  }, [lightboxImage])

  useEffect(() => {
    if (!isMobileMenuOpen) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMobileMenuOpen(false)
    }

    window.addEventListener("keydown", closeOnEscape)
    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [isMobileMenuOpen])

  useEffect(() => {
    const updateBackButton = () => setIsBackCompact(window.scrollY > 180)
    updateBackButton()
    window.addEventListener("scroll", updateBackButton, { passive: true })
    return () => window.removeEventListener("scroll", updateBackButton)
  }, [])

  useEffect(() => {
    if (isCasePage) {
      setActiveNav("work")
      return
    }

    if (isResumePage) {
      setActiveNav("resume")
      return
    }

    const updateActiveNav = () => {
      const marker = window.scrollY + window.innerHeight * 0.3
      let active = "home"

      for (const id of ["work", "experience", "about"]) {
        const section = document.getElementById(id)
        if (section && marker >= section.offsetTop) active = id
      }

      setActiveNav(active)
    }

    updateActiveNav()
    window.addEventListener("scroll", updateActiveNav, { passive: true })
    window.addEventListener("resize", updateActiveNav)
    return () => {
      window.removeEventListener("scroll", updateActiveNav)
      window.removeEventListener("resize", updateActiveNav)
    }
  }, [isCasePage, isResumePage])

  return (
    <div
      className={`site-shell ${
        isCasePage
          ? `is-case route-${caseSlug}`
          : isResumePage
            ? "is-resume"
            : "is-home"
      }`}
    >
      <header className="nav">
        <div className="nav-brand">
          {isInnerPage && (
            <Link
              href={isCasePage ? "/#work" : "/"}
              className={`nav-back ${isBackCompact ? "is-compact" : ""}`}
              ariaLabel={
                isCasePage ? "Back to selected research" : "Back to homepage"
              }
            >
              <ArrowIcon />
              <span>Back</span>
            </Link>
          )}
          <Link href={isInnerPage ? "/" : "#top"} className="wordmark">
            Brendon Keo<span className="wordmark-dot">.</span>
          </Link>
        </div>
        <button
          type="button"
          className="nav-menu-toggle"
          aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="main-navigation"
          onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
        >
          <MenuIcon isOpen={isMobileMenuOpen} />
        </button>
        <nav
          id="main-navigation"
          className={isMobileMenuOpen ? "is-open" : ""}
          aria-label="Main navigation"
        >
          <Link
            href={isInnerPage ? "/" : "#top"}
            className={`nav-link nav-home ${
              activeNav === "home" ? "is-active" : ""
            }`}
            ariaCurrent={activeNav === "home" ? "location" : undefined}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Home
          </Link>
          <div className="nav-work">
            <Link
              href={`${homePrefix}#work`}
              ariaHaspopup="true"
              className={`nav-link ${activeNav === "work" ? "is-active" : ""}`}
              ariaCurrent={activeNav === "work" ? "location" : undefined}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Work
            </Link>
            <div className="work-submenu" aria-label="Selected research">
              <Link
                href="/work/mosaic"
                ariaCurrent={caseSlug === "mosaic" ? "page" : undefined}
              >
                <span>01</span>
                Mosaic
              </Link>
              <Link
                href="/work/waypoints"
                ariaCurrent={caseSlug === "waypoints" ? "page" : undefined}
              >
                <span>02</span>
                Waypoints
              </Link>
              <Link
                href="/work/brave-space-alliance"
                ariaCurrent={
                  caseSlug === "brave-space-alliance" ? "page" : undefined
                }
              >
                <span>03</span>
                Brave Space Alliance
              </Link>
            </div>
          </div>
          <Link
            href={`${homePrefix}#experience`}
            className={`nav-link ${
              activeNav === "experience" ? "is-active" : ""
            }`}
            ariaCurrent={activeNav === "experience" ? "location" : undefined}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Experience
          </Link>
          <Link
            href={`${homePrefix}#about`}
            className={`nav-link ${activeNav === "about" ? "is-active" : ""}`}
            ariaCurrent={activeNav === "about" ? "location" : undefined}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/resume"
            className={`nav-link nav-resume ${
              activeNav === "resume" ? "is-active" : ""
            }`}
            ariaCurrent={activeNav === "resume" ? "page" : undefined}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Résumé
          </Link>
          <Link
            href="https://www.linkedin.com/in/brendon-keo-16b50023a/"
            target="_blank"
            rel="noreferrer"
            className="nav-contact"
            ariaLabel="Visit Brendon Keo’s LinkedIn profile in a new tab"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            LinkedIn <ArrowIcon />
          </Link>
        </nav>
      </header>

      <main id="top">
        <section className="hero home-only" aria-labelledby="hero-title">
          <div className="hero-status">
            <span className="status-pulse" aria-hidden="true" />
            UX researcher · Chicago
          </div>
          <Text as="h1" id="hero-title">
            I help teams make better product decisions through research
          </Text>
          <div className="hero-bottom">
            <Text className="hero-intro">
              I’m Brendon Keo, a UX researcher with a background in psychology
              and human-computer interaction, focused on usability,
              accessibility, and human behavior.
            </Text>
            <div className="hero-actions">
              <Link
                href="/Brendon-Keo-Resume.pdf"
                download
                className="text-link hero-resume"
              >
                Download résumé <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="hero-ruler" aria-label="Research approach">
            <div>
              <Text as="span">01</Text>
              <Text as="strong">Observe</Text>
              <Text>Understand people, context, and behavior.</Text>
            </div>
            <div>
              <Text as="span">02</Text>
              <Text as="strong">Make sense</Text>
              <Text>Find patterns, needs, and root causes.</Text>
            </div>
            <div>
              <Text as="span">03</Text>
              <Text as="strong">Move forward</Text>
              <Text>Turn evidence into product direction.</Text>
            </div>
          </div>
        </section>

        <section
          className="work-section home-only"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading">
            <Text as="h2" id="work-title">
              Selected research
            </Text>
            <Text>
              Graduate research spanning usability, information architecture,
              and everyday technology use.
            </Text>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article
                className={`project-card ${project.accent} visual-${project.visual}`}
                key={project.number}
              >
                <div className="project-meta">
                  <Text as="span" className="project-number">
                    {project.number}
                  </Text>
                  <Text as="span" className="project-type">
                    Master’s research
                  </Text>
                </div>

                <div className="project-copy">
                  <Text as="h3">{project.title}</Text>
                  <Text className="project-subtitle">{project.subtitle}</Text>
                  <Text className="project-description">
                    {project.description}
                  </Text>
                  <div className="method-list" aria-label="Research methods">
                    {project.methods.map((method) => (
                      <Text as="span" key={method}>
                        {method}
                      </Text>
                    ))}
                  </div>
                  <div className="project-stats">
                    <div>
                      <Text as="strong">{project.sample}</Text>
                      <Text>participants</Text>
                    </div>
                    <div>
                      <Text as="strong">{project.outcome}</Text>
                      <Text>{project.outcomeLabel}</Text>
                    </div>
                  </div>
                </div>

                <div className="project-art">
                  {project.snapshot ? (
                    <img
                      className="project-snapshot"
                      src={project.snapshot}
                      alt=""
                    />
                  ) : (
                    <ProjectVisual type={project.visual} />
                  )}
                  <span className="snapshot-tag">Research snapshot</span>
                  <div className="coming-soon">
                    <span>Case study</span>
                    <span className="project-case-link">
                      {project.status} <ArrowIcon />
                    </span>
                  </div>
                </div>
                <Link
                  href={project.href}
                  className="project-card-link"
                  ariaLabel={`View ${project.title} case study`}
                >
                  <span>View {project.title}</span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section
          className="case-study case-route brave-route"
          id="brave-space-alliance"
          aria-labelledby="brave-title"
        >
          <div className="document-actions" aria-label="Case study formats">
            <div>
              <Text as="span">Available formats</Text>
              <Text>Usability Test Report · PDF and web</Text>
            </div>
            <div>
              <Link
                href="/projects/Brave-Space-Alliance-Usability-Report.pdf"
                download
                className="document-link"
              >
                Download full PDF <ArrowIcon />
              </Link>
              <Link href="#brave-web-version" className="document-link">
                Read web version <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="case-masthead">
            <div>
              <Text as="span" className="eyebrow">
                Case study 03 · Academic usability evaluation
              </Text>
              <Text as="h1" id="brave-title">
                A volunteer journey failed while users believed they succeeded
              </Text>
            </div>
            <Text className="case-lede">
              I evaluated three essential website journeys for Brave Space
              Alliance, a Chicago-based LGBTQIA+ nonprofit. The study uncovered
              a critical recruitment barrier: none of five participants found
              the volunteer application.
            </Text>
          </div>

          <div className="case-facts" aria-label="Study overview">
            <div>
              <Text as="span">Context</Text>
              <Text>Academic evaluation, not commissioned client work</Text>
            </div>
            <div>
              <Text as="span">My responsibility</Text>
              <Text>Planning, moderation, observation, and analysis</Text>
            </div>
            <div>
              <Text as="span">Verified outcome</Text>
              <Text>0 of 5 completed volunteer registration</Text>
            </div>
            <div>
              <Text as="span">Deliverable</Text>
              <Text>Usability report with proposed design direction</Text>
            </div>
          </div>

          <div className="case-narrative" id="brave-web-version">
            <div className="case-sidebar">
              <Text as="span" className="eyebrow">
                My role
              </Text>
              <Text>
                Within a three-person graduate team, I executed study planning,
                moderation, behavioral observation, analysis, and reporting. We
                rotated facilitator, observer, and evaluator roles across five
                remote sessions.
              </Text>
              <div className="case-methods">
                <Text as="span">Methods</Text>
                <Text>
                  Task-based usability testing, think-aloud protocol, behavioral
                  measures, post-task ratings, SUS, and affinity analysis.
                </Text>
              </div>
            </div>

            <div className="case-main">
              <Text as="h2">Could users reach essential ways to participate?</Text>
              <Text>
                Volunteer recruitment, fundraising, and support-group access
                are central to how a nonprofit connects people with services
                and opportunities to contribute. We evaluated whether people
                unfamiliar with the organization could complete each journey
                and understand where the website sent them.
              </Text>

              <div className="metric-row">
                <div>
                  <Text as="strong">0%</Text>
                  <Text>Volunteer task success</Text>
                </div>
                <div>
                  <Text as="strong">100%</Text>
                  <Text>Donation and support-group success</Text>
                </div>
                <div>
                  <Text as="strong">81.5</Text>
                  <Text>Average SUS score</Text>
                </div>
              </div>

              <div className="finding-callout">
                <Text as="span">Critical recruitment barrier</Text>
                <Text as="h2">
                  Confidence concealed a complete volunteer-task failure.
                </Text>
                <Text>
                  All five participants selected a volunteer mailing-list form
                  instead of the actual application hidden in the FAQ. They
                  completed the wrong flow in about a minute, then rated it as
                  easy and reported high confidence. This showed that
                  satisfaction scores alone would have missed a barrier with
                  direct implications for prospective volunteer recruitment.
                </Text>
              </div>
            </div>
          </div>

          <div className="evidence-gallery">
            <figure>
              <ExpandableImage
                src="/projects/brave-volunteer.png"
                alt="Brave Space Alliance volunteer page showing that the prominent form signs users up for a mailing list"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/brave-volunteer.png",
                    alt: "Brave Space Alliance volunteer page showing that the prominent form signs users up for a mailing list",
                  })
                }
              />
              <figcaption>
                <span>01</span>
                The prominent form created false completion. The proposed
                direction separates newsletter enrollment from volunteer
                registration and puts the application where users look.
              </figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src="/projects/brave-donate.png"
                alt="Donation page with three differently labeled donation buttons highlighted"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/brave-donate.png",
                    alt: "Donation page with three differently labeled donation buttons highlighted",
                  })
                }
              />
              <figcaption>
                <span>02</span>
                Multiple donation entry points created uncertainty about which
                path to choose. Clearer labels could help donors understand the
                outcome before committing.
              </figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src="/projects/brave-support.png"
                alt="Support group page where a group contact button unexpectedly opens an email client"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/brave-support.png",
                    alt: "Support group page where a group contact button unexpectedly opens an email client",
                  })
                }
              />
              <figcaption>
                <span>03</span>
                Vague contact labels opened email or Instagram without warning.
                Channel-specific labels could better prepare people seeking
                community support.
              </figcaption>
            </figure>
          </div>

          <div className="recommendation-block">
            <Text as="h2" className="eyebrow">
              Proposed design direction
            </Text>
            <div className="recommendation-grid">
              <div>
                <Text as="span">01</Text>
                <Text as="h3">Put the application where people look</Text>
                <Text>
                  We proposed moving the application out of the FAQ and
                  distinguishing it from newsletter enrollment so prospective
                  volunteers can identify the correct path.
                </Text>
              </div>
              <div>
                <Text as="span">02</Text>
                <Text as="h3">Consolidate donation paths</Text>
                <Text>
                  We proposed one primary donation action, or labels that
                  explain each option, to reduce uncertainty for donors.
                </Text>
              </div>
              <div>
                <Text as="span">03</Text>
                <Text as="h3">Set expectations before redirecting</Text>
                <Text>
                  We proposed identifying email and social destinations in the
                  label so people seeking support know what will open next.
                </Text>
              </div>
            </div>
          </div>
        </section>

        <section
          className="case-study case-route waypoints-case waypoints-route"
          id="waypoints"
          aria-labelledby="waypoints-title"
        >
          <div className="document-actions" aria-label="Case study formats">
            <div>
              <Text as="span">Available formats</Text>
              <Text>Final presentation and web case study</Text>
            </div>
            <div>
              <Link
                href="/projects/Waypoints-Final-Presentation.pdf"
                download
                className="document-link"
              >
                Final presentation · PDF <ArrowIcon />
              </Link>
              <Link
                href="https://www.figma.com/make/LrwANRfBYjHxSOBvAdBVA8/Waypoints---Hi-fi-prototype?fullscreen=1&t=bRZvoyjaYC1qALM6-1&code-node-id=0-6"
                target="_blank"
                rel="noreferrer"
                className="document-link"
                ariaLabel="Open the Waypoints interactive prototype in a new tab"
              >
                Interactive prototype <ArrowIcon />
              </Link>
              <Link href="#waypoints-web-version" className="document-link">
                Read web version <ArrowIcon />
              </Link>
            </div>
          </div>
          <div className="case-masthead">
            <div>
              <Text as="span" className="eyebrow">
                Case study 02 · Independent research and design
              </Text>
              <Text as="h1" id="waypoints-title">
                Research turned a photography concept into a map-first prototype
              </Text>
            </div>
            <Text className="case-lede">
              I independently took Waypoints from concept through usability
              testing and three design iterations. The research showed that
              location state, upload rules, and trust information had to be
              clearer before the concept could support confident use.
            </Text>
          </div>

          <div className="case-facts" aria-label="Study overview">
            <div>
              <Text as="span">Role</Text>
              <Text>End-to-end researcher and interaction designer</Text>
            </div>
            <div>
              <Text as="span">Research evidence</Text>
              <Text>2 testers across 3 core workflows</Text>
            </div>
            <div>
              <Text as="span">Research outcome</Text>
              <Text>Location, upload, and trust requirements clarified</Text>
            </div>
            <div>
              <Text as="span">Deliverable</Text>
              <Text>Interactive prototypes for two mobile layouts</Text>
            </div>
          </div>

          <div className="case-narrative" id="waypoints-web-version">
            <div className="case-sidebar">
              <Text as="span" className="eyebrow">
                My role
              </Text>
              <Text>
                I owned the concept, research plan, moderated sessions,
                synthesis, interaction model, and low- and high-fidelity
                prototypes. I used each finding to make a specific design
                decision rather than treating testing as final validation.
              </Text>
              <div className="case-methods">
                <Text as="span">Methods</Text>
                <Text>
                  Persona development, interaction design, task-based usability
                  testing, think-aloud protocol, observation, prototyping, and
                  iteration.
                </Text>
              </div>
            </div>
            <div className="case-main">
              <Text as="h2">The concept depended on location being understandable</Text>
              <Text>
                Mainstream platforms reward follower count and broad
                popularity. Waypoints instead organizes photography around real
                places, local discovery, and voting. For that model to work,
                people needed to understand where they were, which waypoint was
                nearby, when uploads were allowed, and how locations and photos
                would be reviewed.
              </Text>
              <div className="metric-row">
                <div>
                  <Text as="strong">6/6</Text>
                  <Text>Task attempts completed, with observed friction</Text>
                </div>
                <div>
                  <Text as="strong">3</Text>
                  <Text>Core workflows evaluated</Text>
                </div>
                <div>
                  <Text as="strong">3</Text>
                  <Text>Design iterations from concept to high fidelity</Text>
                </div>
              </div>
              <div className="research-process">
                <div>
                  <Text as="span">01 · Product model</Text>
                  <Text as="h3">Define a location-based core loop</Text>
                  <Text>
                    I translated discover, capture, vote, and return into three
                    testable workflows: explore a waypoint, upload a photo, and
                    suggest a new location.
                  </Text>
                </div>
                <div>
                  <Text as="span">02 · Research finding</Text>
                  <Text as="h3">Make proximity and system status explicit</Text>
                  <Text>
                    Both participants completed the tasks, but their questions
                    and backtracking exposed uncertainty about location,
                    distance, upload eligibility, and saved uploads.
                  </Text>
                </div>
                <div>
                  <Text as="span">03 · Design response</Text>
                  <Text as="h3">Build the interface around the map</Text>
                  <Text>
                    I expanded the map, clarified current location and
                    proximity, surfaced upload states, and added privacy and
                    safety disclosures.
                  </Text>
                </div>
              </div>
            </div>
          </div>

          <div className="theme-grid">
            <div>
              <Text as="span">Finding 01</Text>
              <Text as="h3">Location context was too easy to miss</Text>
              <Text>
                Participants wanted their current position, waypoint distance,
                and upload eligibility to be visible. I made the map dominant
                and added clearer proximity states.
              </Text>
            </div>
            <div>
              <Text as="span">Finding 02</Text>
              <Text as="h3">Useful features needed clearer language</Text>
              <Text>
                “Save upload for later,” “shots,” and ranking labels did not
                consistently communicate what would happen next. I revised
                labels and separated saved uploads into a dedicated flow.
              </Text>
            </div>
            <div>
              <Text as="span">Finding 03</Text>
              <Text as="h3">Trust was part of the experience</Text>
              <Text>
                Both participants asked how new waypoints, photo authenticity,
                moderation, and location safety would be verified. I added
                disclosures, reporting controls, and more complete waypoint
                submission requirements.
              </Text>
            </div>
          </div>

          <div className="evidence-gallery mosaic-gallery">
            <figure>
              <ExpandableImage
                src="/projects/waypoints-map.webp"
                alt="Waypoints high-fidelity explore screen with a large Chicago map, nearby photo locations, and a selected waypoint"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/waypoints-map.webp",
                    alt: "Waypoints high-fidelity explore screen with a large Chicago map, nearby photo locations, and a selected waypoint",
                  })
                }
              />
              <figcaption>
                <span>01</span>
                The map-first redesign makes current location, distance, and
                waypoint availability visible at the point of decision.
              </figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src="/projects/waypoints-voting.webp"
                alt="Waypoints voting screen showing a photo of Cloud Gate with controls to vote or save it"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/waypoints-voting.webp",
                    alt: "Waypoints voting screen showing a photo of Cloud Gate with controls to vote or save it",
                  })
                }
              />
              <figcaption>
                <span>02</span>
                The photo-centered view separates voting and uploading while
                preserving the location context that participants expected.
              </figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src="/projects/waypoints-suggest.webp"
                alt="Waypoints create-a-waypoint form with a location preview, reference photo upload, and safety details"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/waypoints-suggest.webp",
                    alt: "Waypoints create-a-waypoint form with a location preview, reference photo upload, and safety details",
                  })
                }
              />
              <figcaption>
                <span>03</span>
                The expanded suggestion flow adds a location preview, reference
                photo, and review expectations in response to trust concerns.
              </figcaption>
            </figure>
          </div>

          <div className="design-implication">
            <Text as="span" className="eyebrow">
              The iteration
            </Text>
            <Text as="h2">
              Research made the map the interface, not its background.
            </Text>
            <Text>
              The final deliverables include standard and widescreen mobile
              prototypes with the same core navigation and functionality. This
              let me account for different screen proportions while preserving
              the map, photo actions, proximity states, and trust information
              that the research identified as essential.
            </Text>
          </div>
        </section>

        <section
          className="case-study case-route mosaic-route"
          aria-labelledby="mosaic-title"
        >
          <div className="document-actions" aria-label="Case study formats">
            <div>
              <Text as="span">Available formats</Text>
              <Text>Final research and design report · PDF and web</Text>
            </div>
            <div>
              <Link
                href="/projects/Mosaic-Final-Report.pdf"
                download
                className="document-link"
              >
                Download full PDF <ArrowIcon />
              </Link>
              <Link
                href="https://www.figma.com/proto/drjParluyIVsEAhM55mzCr/Mosaic-Hi-fi-Prototype?node-id=242-3337&p=f&t=MR2RQPAe8MXWuTwo-8&scaling=scale-down&content-scaling=fixed&page-id=1%3A6&starting-point-node-id=242%3A3337&hide-ui=1"
                target="_blank"
                rel="noreferrer"
                className="document-link"
                ariaLabel="Open the Mosaic interactive prototype in a new tab"
              >
                Interactive prototype <ArrowIcon />
              </Link>
              <Link href="#mosaic-web-version" className="document-link">
                Read web version <ArrowIcon />
              </Link>
            </div>
          </div>

          <div className="case-masthead">
            <div>
              <Text as="span" className="eyebrow">
                Case study 01 · Generative and evaluative research
              </Text>
              <Text as="h1" id="mosaic-title">
                Clarifying a media tracker before asking users to build a habit
              </Text>
            </div>
            <Text className="case-lede">
              Within a distributed four-person team, I researched how people
              organize and reflect on media. Competitive analysis and three
              research rounds informed Mosaic’s product strategy, information
              architecture, and high-fidelity prototype.
            </Text>
          </div>

          <div className="case-facts" aria-label="Study overview">
            <div>
              <Text as="span">Role</Text>
              <Text>UX researcher in a distributed team</Text>
            </div>
            <div>
              <Text as="span">Strategic input</Text>
              <Text>Goodreads and Letterboxd competitive analysis</Text>
            </div>
            <div>
              <Text as="span">Research evidence</Text>
              <Text>13 participants across 3 rounds</Text>
            </div>
            <div>
              <Text as="span">Outcome</Text>
              <Text>Revised IA and prototype with 94.5 mean SUS</Text>
            </div>
          </div>

          <div className="case-narrative" id="mosaic-web-version">
            <div className="case-sidebar">
              <Text as="span" className="eyebrow">
                My role
              </Text>
              <Text>
                I executed competitive analysis and shared responsibility for
                interviews, synthesis, prototyping, usability testing,
                iteration, and reporting. Working remotely required our team to
                align evidence across researchers before making collective
                product and design decisions.
              </Text>
              <div className="case-methods">
                <Text as="span">Methods</Text>
                <Text>
                  Competitive analysis, heuristic evaluation, semi-structured
                  interviews, inductive coding, affinity mapping, prototyping,
                  task-based usability testing, and SUS.
                </Text>
              </div>
            </div>

            <div className="case-main">
              <Text as="h2">The product had to earn the effort it asked of users</Text>
              <Text>
                People already save and organize media in passive ways that
                require almost no effort. We needed to determine which product
                functions could provide enough value to justify onboarding,
                content entry, collection management, and reflection.
              </Text>

              <div className="metric-row">
                <div>
                  <Text as="strong">2</Text>
                  <Text>Competing platforms evaluated</Text>
                </div>
                <div>
                  <Text as="strong">10</Text>
                  <Text>Usability sessions across two rounds</Text>
                </div>
                <div>
                  <Text as="strong">94.5</Text>
                  <Text>Mean SUS, high-fidelity prototype</Text>
                </div>
              </div>

              <div className="research-process">
                <div>
                  <Text as="span">01 · Product strategy</Text>
                  <Text as="h3">Competitive patterns defined the opportunity</Text>
                  <Text>
                    Analysis of Goodreads and Letterboxd showed how existing
                    products organize media, support discovery, and create
                    friction. We used those patterns to define what Mosaic
                    should differentiate.
                  </Text>
                </div>
                <div>
                  <Text as="span">02 · Research finding</Text>
                  <Text as="h3">Core workflows lacked a clear mental model</Text>
                  <Text>
                    Low-fidelity testing showed that onboarding did not explain
                    the product and that content entry and collection controls
                    were difficult to discover.
                  </Text>
                </div>
                <div>
                  <Text as="span">03 · Design response</Text>
                  <Text as="h3">Evidence directed structural changes</Text>
                  <Text>
                    We revised onboarding, navigation, entry creation, and
                    collection controls, then evaluated whether the
                    high-fidelity prototype matched user expectations.
                  </Text>
                </div>
              </div>
            </div>
          </div>

          <div className="theme-grid">
            <div>
              <Text as="span">Research insight 01</Text>
              <Text as="h3">Passive tracking sets a very high bar</Text>
              <Text>
                Participants already kept books, lists, and digital libraries. A
                new product had to compete with systems that felt close to doing
                nothing. This supported reducing required setup and making
                content entry available where users naturally look.
              </Text>
            </div>
            <div>
              <Text as="span">Research insight 02</Text>
              <Text as="h3">Reflection has value, but little motivation</Text>
              <Text>
                People liked the idea of remembering their thoughts, yet the
                effort of writing often outweighed the perceived benefit. The
                finding kept lightweight, optional reflection as an open
                product question rather than treating it as solved.
              </Text>
            </div>
            <div>
              <Text as="span">Research insight 03</Text>
              <Text as="h3">Lists and trusted people support discovery</Text>
              <Text>
                Participants were confident list-makers and relied more on
                friends and social channels than aggregated review platforms.
                We prioritized collection management and social discovery over
                simply reproducing ratings from competing products.
              </Text>
            </div>
          </div>

          <div className="finding-callout mosaic-finding">
              <Text as="span">Research outcome</Text>
            <Text as="h2">
              The redesign resolved observed structural failures. Motivation
              remained the harder product question.
            </Text>
            <Text>
              Round one showed that users left onboarding without a clear mental
              model and struggled to discover the Add Entry flow. After revising
              onboarding, moving key actions, and clarifying controls, all
              high-fidelity participants understood the product and completed
              the core tasks. The 94.5 mean SUS score supports the usability of
              that tested prototype, not long-term adoption.
            </Text>
          </div>

          <div className="evidence-gallery mosaic-gallery">
            <figure>
              <ExpandableImage
                src="/projects/mosaic-onboarding.png"
                alt="Six Mosaic onboarding screens explaining media tracking, diary entries, shelves, and social discovery"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/mosaic-onboarding.png",
                    alt: "Six Mosaic onboarding screens explaining media tracking, diary entries, shelves, and social discovery",
                  })
                }
              />
              <figcaption>
                <span>01</span>
                New introductory screens addressed the comprehension gap by
                explaining Mosaic’s purpose before account creation.
              </figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src="/projects/mosaic-shelves.png"
                alt="Mosaic shelf screens showing grid and list views and the flow for adding media to a collection"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/mosaic-shelves.png",
                    alt: "Mosaic shelf screens showing grid and list views and the flow for adding media to a collection",
                  })
                }
              />
              <figcaption>
                <span>02</span>
                Revised shelf controls made collection management more visible
                after users missed the original view toggle.
              </figcaption>
            </figure>
            <figure>
              <ExpandableImage
                src="/projects/mosaic-diary.png"
                alt="Mosaic screens for writing a media reflection and viewing the diary"
                buttonClassName="evidence-image-button"
                onOpen={() =>
                  setLightboxImage({
                    src: "/projects/mosaic-diary.png",
                    alt: "Mosaic screens for writing a media reflection and viewing the diary",
                  })
                }
              />
              <figcaption>
                <span>03</span>
                The reflection flow reduced interaction complexity, while the
                motivation to write remained a question for future research.
              </figcaption>
            </figure>
          </div>

          <div className="recommendation-block">
            <Text as="h2" className="eyebrow">
              Evidence-based next steps
            </Text>
            <div className="recommendation-grid">
              <div>
                <Text as="span">01</Text>
                <Text as="h3">Reduce onboarding commitment</Text>
                <Text>
                  Further reduce required preference selection and make
                  skipping unmistakable so users can reach the product value
                  sooner.
                </Text>
              </div>
              <div>
                <Text as="span">02</Text>
                <Text as="h3">Support more than one mental model</Text>
                <Text>
                  Preserve the primary Add Entry action and add contextual entry
                  points where different users expect to find them.
                </Text>
              </div>
              <div>
                <Text as="span">03</Text>
                <Text as="h3">Study motivation, not only usability</Text>
                <Text>
                  Evaluate lighter-weight reflection and integrations before
                  claiming that usability improvements will support continued
                  use.
                </Text>
              </div>
            </div>
          </div>
        </section>

        <section
          className="process-section home-only"
          aria-labelledby="process-title"
        >
          <div className="process-intro">
            <Text as="span" className="eyebrow">
              How I work
            </Text>
            <Text as="h2" id="process-title">
              Research that is credible, actionable, and tied to product
              decisions.
            </Text>
          </div>
          <div className="process-steps">
            <div>
              <Text as="span">01</Text>
              <Text as="h3">Research rigor</Text>
              <Text>I build studies that teams can trust.</Text>
              <ul>
                <li>
                  <strong>Method fit</strong>
                  Match the approach to the product question and constraints.
                </li>
                <li>
                  <strong>Systematic evidence</strong>
                  Collect and analyze data using a clear, repeatable process.
                </li>
                <li>
                  <strong>Study transparency</strong>
                  Surface biases, assumptions, and limitations.
                </li>
              </ul>
            </div>
            <div>
              <Text as="span">02</Text>
              <Text as="h3">Actionable insights</Text>
              <Text>I turn complex evidence into clear direction.</Text>
              <ul>
                <li>
                  <strong>Clear synthesis</strong>
                  Turn patterns into focused, defensible findings.
                </li>
                <li>
                  <strong>Root causes</strong>
                  Identify underlying problems—not only surface symptoms.
                </li>
                <li>
                  <strong>Practical direction</strong>
                  Connect findings to evidence-based recommendations.
                </li>
              </ul>
            </div>
            <div>
              <Text as="span">03</Text>
              <Text as="h3">Product impact</Text>
              <Text>I make research useful beyond the final report.</Text>
              <ul>
                <li>
                  <strong>Decision influence</strong>
                  Shape product, design, and strategic choices.
                </li>
                <li>
                  <strong>Stakeholder clarity</strong>
                  Communicate effectively across functions.
                </li>
                <li>
                  <strong>Visible outcomes</strong>
                  Track and communicate what the research changed.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section
          className="experience-section home-only"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="experience-heading">
            <Text as="span" className="eyebrow">
              Research experience
            </Text>
            <Text as="h2" id="experience-title">
              DePaul University
            </Text>
            <Text>
              Graduate work focused on human–computer interaction,
              accessibility, and evidence-based design.
            </Text>
          </div>

          <div className="experience-list">
            <article className="experience-item">
              <div className="experience-date">
                <Text as="span">2026</Text>
                <Text as="span">Chicago, IL</Text>
              </div>
              <div className="experience-detail">
                <Text as="h3">Graduate Assistant Researcher</Text>
                <Text as="span" className="experience-org">
                  ditava lab · DePaul University
                </Text>
                <Text>
                  I work with a research team developing a taxonomy of
                  accessibility needs in audiovisual media for people who are
                  blind or have low vision. My role includes qualitative coding
                  with a structured codebook, reviewing academic literature,
                  and synthesizing findings to support research decisions.
                </Text>
                <div className="publication-note">
                  <div className="publication-mark" aria-hidden="true">
                    2027
                  </div>
                  <div>
                    <Text as="span">Publication in progress</Text>
                    <Text as="h3">Paper pending submission</Text>
                    <Text>
                      The paper presents a taxonomy designed to help make
                      audiovisual media more accessible for blind and low-vision
                      audiences. Publication is expected in 2027.
                    </Text>
                  </div>
                </div>
              </div>
            </article>

            <article className="experience-item">
              <div className="experience-date">
                <Text as="span">November 2026</Text>
                <Text as="span">GPA 4.0</Text>
              </div>
              <div className="experience-detail">
                <Text as="h3">M.S. Human–Computer Interaction</Text>
                <Text as="span" className="experience-org">
                  DePaul University
                </Text>
                <Text>
                  Graduate study in UX research methods, usability evaluation,
                  information architecture, interaction design, and
                  accessibility.
                </Text>
              </div>
            </article>
          </div>
        </section>

        <section
          className="about-section home-only"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="about-label">
            <Text as="span" className="eyebrow">
              About me
            </Text>
            <img
              className="about-photo"
              src="/brendon-keo-headshot.webp"
              alt="Brendon Keo"
            />
          </div>
          <div className="about-copy">
            <Text as="h2" id="about-title">
              A psychology background with a practical view of how people work.
            </Text>
            <Text>
              Before starting my HCI master’s at DePaul, I earned a B.S. in
              Psychology from UIC, graduating summa cum laude. That foundation
              shapes how I plan studies, interpret behavior, and communicate
              evidence. My experience leading teams in a fast-paced retail
              environment also keeps my work grounded in the realities of time,
              tools, and competing priorities.
            </Text>
            <div className="about-links">
              <Link
                href="/Brendon-Keo-Resume.pdf"
                download
                className="text-link"
              >
                Download résumé <ArrowIcon />
              </Link>
              <Link
                href="https://mail.google.com/mail/?view=cm&fs=1&to=keo.brendon@gmail.com"
                target="_blank"
                rel="noreferrer"
                className="text-link"
                ariaLabel="Compose an email to Brendon Keo in a new tab"
              >
                Email me <ArrowIcon />
              </Link>
            </div>
          </div>
        </section>

        <section
          className="resume-page resume-route"
          aria-labelledby="resume-title"
        >
          <div className="resume-heading">
            <div>
              <Text as="span" className="eyebrow">
                Résumé
              </Text>
              <Text as="h1" id="resume-title">
                Brendon Keo
              </Text>
            </div>
            <div className="resume-summary">
              <Text>
                UX researcher with a background in psychology and
                human–computer interaction, focused on usability,
                accessibility, and human behavior.
              </Text>
              <Link
                href="/Brendon-Keo-Resume.pdf"
                download
                className="text-link hero-resume"
              >
                Download PDF <ArrowIcon />
              </Link>
            </div>
          </div>
          <article className="resume-sheet" aria-label="Résumé details">
            <ul className="resume-contact-list" aria-label="Contact information">
              <li>
                <Link href="mailto:keo.brendon@gmail.com">
                  keo.brendon@gmail.com
                </Link>
              </li>
              <li>
                <Link href="tel:+16303739454">630-373-9454</Link>
              </li>
              <li>Chicago, Illinois</li>
            </ul>

            <section aria-labelledby="resume-education">
              <Text as="h2" id="resume-education">
                Education
              </Text>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">DePaul University</Text>
                  <Text as="span">November 2026</Text>
                </div>
                <Text className="resume-role">
                  M.S. Human–Computer Interaction · GPA 4.0
                </Text>
              </div>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">University of Illinois Chicago</Text>
                  <Text as="span">August 2024</Text>
                </div>
                <Text className="resume-role">
                  B.S. Psychology · GPA 4.0 · Summa cum laude
                </Text>
              </div>
            </section>

            <section aria-labelledby="resume-research">
              <Text as="h2" id="resume-research">
                Research experience
              </Text>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">ditava lab · DePaul University</Text>
                  <Text as="span">April—November 2026</Text>
                </div>
                <Text className="resume-role">
                  Graduate Research Assistant
                </Text>
                <Text className="resume-overview">
                  Investigated multimedia accessibility barriers to inform
                  inclusive technologies that improve access to audiovisual
                  content for people with disabilities.
                </Text>
                <ul>
                  <li>
                    Produced structured qualitative datasets of audiovisual
                    media, enabling systematic analysis of multimedia
                    accessibility barriers.
                  </li>
                  <li>
                    Synthesized academic literature to guide methodological
                    decisions and strengthen research practices.
                  </li>
                  <li>
                    Developed browser-based automation tools to streamline
                    qualitative coding workflows and reduce manual navigation.
                  </li>
                  <li>
                    Developed findings for a manuscript intended to inform
                    future accessible multimedia technologies; submission
                    pending.
                  </li>
                </ul>
              </div>
            </section>

            <section aria-labelledby="resume-projects">
              <Text as="h2" id="resume-projects">
                Selected UX projects
              </Text>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">Waypoints · Independent project</Text>
                  <Text as="span">November 2026</Text>
                </div>
                <Text className="resume-role">UX Researcher & Designer</Text>
                <ul>
                  <li>
                    Transformed a gamified photography concept into a
                    research-informed, working interactive prototype through
                    three iterative design cycles.
                  </li>
                  <li>
                    Executed usability testing to uncover friction in
                    location-based interactions and content uploads, informing
                    targeted improvements to core workflows.
                  </li>
                  <li>
                    Refined map interactions, proximity indicators, and privacy
                    disclosures to simplify navigation, clarify location
                    requirements, and increase transparency.
                  </li>
                  <li>
                    Delivered interactive high-fidelity prototypes for multiple
                    mobile screen sizes with consistent functionality and
                    navigation.
                  </li>
                </ul>
              </div>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">Mosaic · Collaborative capstone</Text>
                  <Text as="span">August 2026</Text>
                </div>
                <Text className="resume-role">UX Researcher</Text>
                <ul>
                  <li>
                    Executed competitive research in a distributed team,
                    evaluating Amazon Goodreads and Letterboxd to inform product
                    strategy and design decisions.
                  </li>
                  <li>
                    Tested core onboarding, content entry, and collection
                    management workflows, uncovering barriers to product
                    comprehension and feature discoverability.
                  </li>
                  <li>
                    Recommended changes to onboarding, entry creation, and
                    information architecture based on observed behavior.
                  </li>
                </ul>
              </div>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">
                    Brave Space Alliance · Usability evaluation
                  </Text>
                  <Text as="span">March 2025</Text>
                </div>
                <Text className="resume-role">UX Researcher</Text>
                <ul>
                  <li>
                    Evaluated a Chicago-based LGBTQIA+ nonprofit website,
                    uncovering barriers to volunteer recruitment, fundraising,
                    and community support services.
                  </li>
                  <li>
                    Exposed a critical recruitment barrier: every study
                    participant was unable to locate the volunteer registration
                    form.
                  </li>
                  <li>
                    Developed evidence-based recommendations to streamline
                    registration, simplify donation pathways, and improve
                    access to community resources.
                  </li>
                </ul>
              </div>
            </section>

            <section aria-labelledby="resume-additional">
              <Text as="h2" id="resume-additional">
                Additional experience
              </Text>
              <div className="resume-entry">
                <div className="resume-entry-heading">
                  <Text as="h3">Target · Glendale Heights, Illinois</Text>
                  <Text as="span">May 2019—Present</Text>
                </div>
                <Text className="resume-role">Fulfillment Team Member</Text>
                <ul>
                  <li>
                    Managed high-volume fulfillment workflows under strict
                    60-minute deadlines.
                  </li>
                  <li>
                    Coordinated workloads for more than 20 team members and
                    identified operational bottlenecks.
                  </li>
                </ul>
              </div>
            </section>

            <section aria-labelledby="resume-skills">
              <Text as="h2" id="resume-skills">
                Skills
              </Text>
              <div className="resume-skill-list">
                <Text>
                  <strong>Research methods:</strong> Usability testing,
                  interviews, contextual inquiry, heuristic evaluation, and
                  survey design
                </Text>
                <Text>
                  <strong>Research and analysis:</strong> Quantitative research,
                  qualitative research, affinity mapping, statistical analysis,
                  and research synthesis
                </Text>
                <Text>
                  <strong>Design:</strong> User-centered design, interaction
                  design, and high-fidelity prototyping
                </Text>
                <Text>
                  <strong>Accessibility:</strong> WCAG 2.2, accessibility
                  auditing, assistive technology research, inclusive design,
                  multimedia accessibility, and screen reader testing
                </Text>
                <Text>
                  <strong>Tools:</strong> Figma, Axure, Qualtrics,
                  ATLAS.ti, SPSS, UserTesting, HTML/CSS/JavaScript, Microsoft
                  Office, and Google Workspace
                </Text>
              </div>
            </section>
          </article>
        </section>
      </main>

      {lightboxImage && (
        <div
          className="lightbox-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setLightboxImage(null)
          }}
        >
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="Expanded project image"
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxImage(null)}
              autoFocus
            >
              Close
            </button>
            <img src={lightboxImage.src} alt={lightboxImage.alt} />
            <p aria-hidden="true">{lightboxImage.alt}</p>
          </div>
        </div>
      )}

      <footer>
        <div className="footer-intro">
          <Text as="span">Contact</Text>
          <Text as="h2">Let’s connect.</Text>
        </div>
        <div className="footer-contact-links">
          <Link
            href="https://mail.google.com/mail/?view=cm&fs=1&to=keo.brendon@gmail.com"
            target="_blank"
            rel="noreferrer"
            className="footer-cta"
            ariaLabel="Compose an email to Brendon Keo in a new tab"
          >
            Email me <ArrowIcon />
          </Link>
          <Link
            href="https://www.linkedin.com/in/brendon-keo-16b50023a/"
            target="_blank"
            rel="noreferrer"
            className="footer-cta"
            ariaLabel="Visit Brendon Keo’s LinkedIn profile in a new tab"
          >
            LinkedIn <ArrowIcon />
          </Link>
        </div>
        <div className="footer-base">
          <Text>Brendon Keo · UX Researcher</Text>
          <Text>Chicago, IL · 2026</Text>
        </div>
      </footer>
    </div>
  )
}

export default App
