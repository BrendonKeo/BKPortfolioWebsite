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
    snapshotAlt:
      "Mosaic mobile onboarding screens for tracking and reflecting on media",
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
    snapshotAlt:
      "Waypoints mobile explore screen with a Chicago map and nearby photography locations",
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
    snapshotAlt:
      "Brave Space Alliance volunteer page showing the prominent mailing-list form",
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
        <nav aria-label="Main navigation">
          <Link
            href={isInnerPage ? "/" : "#top"}
            className={`nav-link nav-home ${
              activeNav === "home" ? "is-active" : ""
            }`}
            ariaCurrent={activeNav === "home" ? "location" : undefined}
          >
            Home
          </Link>
          <div className="nav-work">
            <Link
              href={`${homePrefix}#work`}
              ariaHaspopup="true"
              className={`nav-link ${activeNav === "work" ? "is-active" : ""}`}
              ariaCurrent={activeNav === "work" ? "location" : undefined}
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
          >
            Experience
          </Link>
          <Link
            href={`${homePrefix}#about`}
            className={`nav-link ${activeNav === "about" ? "is-active" : ""}`}
            ariaCurrent={activeNav === "about" ? "location" : undefined}
          >
            About
          </Link>
          <Link
            href="/resume"
            className={`nav-link nav-resume ${
              activeNav === "resume" ? "is-active" : ""
            }`}
            ariaCurrent={activeNav === "resume" ? "page" : undefined}
          >
            Résumé
          </Link>
          <Link
            href="https://www.linkedin.com/in/brendon-keo-16b50023a/"
            target="_blank"
            rel="noreferrer"
            className="nav-contact"
            ariaLabel="Visit Brendon Keo’s LinkedIn profile in a new tab"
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
                    <ExpandableImage
                      className="project-snapshot"
                      src={project.snapshot}
                      alt={project.snapshotAlt}
                      buttonClassName="project-snapshot-button"
                      onOpen={() =>
                        setLightboxImage({
                          src: project.snapshot,
                          alt: project.snapshotAlt,
                        })
                      }
                    />
                  ) : (
                    <ProjectVisual type={project.visual} />
                  )}
                  <span className="snapshot-tag">Click image to enlarge</span>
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
                Case study 03 · Usability evaluation
              </Text>
              <Text as="h1" id="brave-title">
                When users think they succeeded—but didn’t
              </Text>
            </div>
            <Text className="case-lede">
              A five-participant usability study revealed that every person
              failed the volunteer sign-up task while believing they had
              completed it successfully.
            </Text>
          </div>

          <div className="case-facts" aria-label="Study overview">
            <div>
              <Text as="span">Context</Text>
              <Text>Graduate team project</Text>
            </div>
            <div>
              <Text as="span">Team</Text>
              <Text>3 researchers</Text>
            </div>
            <div>
              <Text as="span">Sessions</Text>
              <Text>5 remote moderated tests</Text>
            </div>
            <div>
              <Text as="span">Study type</Text>
              <Text>Formative + summative</Text>
            </div>
          </div>

          <div className="case-narrative" id="brave-web-version">
            <div className="case-sidebar">
              <Text as="span" className="eyebrow">
                My role
              </Text>
              <Text>
                Our three-person team rotated facilitator, observer, and
                evaluator roles across sessions. I contributed to study
                planning, moderation, behavioral observation, analysis, and the
                final report.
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
              <Text as="h2">The research question</Text>
              <Text>
                Could people unfamiliar with Brave Space Alliance use its
                website to volunteer, make a one-time donation, and learn about
                a support group?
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
                <Text as="span">The pivotal finding</Text>
                <Text as="h2">
                  Perceived ease concealed a complete task failure.
                </Text>
                <Text>
                  All five participants selected a volunteer mailing-list form
                  instead of the actual application hidden in the FAQ. They
                  completed the wrong flow in about a minute, then rated it as
                  easy and reported high confidence.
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
                The visually prominent volunteer form was actually a mailing
                list, while the application was located elsewhere.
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
                Multiple donation entry points led to the same-looking decision
                with unclear differences.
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
                Vague contact labels sent users to email or Instagram without
                setting that expectation.
              </figcaption>
            </figure>
          </div>

          <div className="recommendation-block">
            <Text as="h2" className="eyebrow">
              What we recommended
            </Text>
            <div className="recommendation-grid">
              <div>
                <Text as="span">01</Text>
                <Text as="h3">Put the application where people look</Text>
                <Text>
                  Move the volunteer application out of the FAQ and clearly
                  distinguish it from newsletter enrollment.
                </Text>
              </div>
              <div>
                <Text as="span">02</Text>
                <Text as="h3">Consolidate donation paths</Text>
                <Text>
                  Use one clear donation action or label each option by its
                  distinct outcome.
                </Text>
              </div>
              <div>
                <Text as="span">03</Text>
                <Text as="h3">Set expectations before redirecting</Text>
                <Text>
                  Identify email and external social links directly in support
                  group contact labels.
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
                Case study 02 · Interaction design and usability
              </Text>
              <Text as="h1" id="waypoints-title">
                Making photography a reason to explore the city
              </Text>
            </div>
            <Text className="case-lede">
              A location-based social concept that helps photographers discover
              subjects, share their work, and compete around real places.
            </Text>
          </div>

          <div className="case-facts" aria-label="Study overview">
            <div>
              <Text as="span">Role</Text>
              <Text>Independent researcher and designer</Text>
            </div>
            <div>
              <Text as="span">Participants</Text>
              <Text>2 usability testers</Text>
            </div>
            <div>
              <Text as="span">Method</Text>
              <Text>Remote moderated usability testing</Text>
            </div>
            <div>
              <Text as="span">Output</Text>
              <Text>Map-first high-fidelity prototype</Text>
            </div>
          </div>

          <div className="case-narrative" id="waypoints-web-version">
            <div className="case-sidebar">
              <Text as="span" className="eyebrow">
                My role
              </Text>
              <Text>
                I developed the concept, interaction model, low- and
                high-fidelity prototypes, research plan, moderated sessions,
                synthesis, and design iteration.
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
              <Text as="h2">The design challenge</Text>
              <Text>
                Mainstream platforms reward follower count and broad
                popularity. Waypoints explores whether location-based discovery
                and friendly competition can make photography feel more local,
                creative, and motivating for hobbyists.
              </Text>
              <div className="metric-row">
                <div>
                  <Text as="strong">3</Text>
                  <Text>Core tasks tested</Text>
                </div>
                <div>
                  <Text as="strong">2</Text>
                  <Text>Moderated participants</Text>
                </div>
                <div>
                  <Text as="strong">All</Text>
                  <Text>Tasks completed by both participants</Text>
                </div>
              </div>
              <div className="research-process">
                <div>
                  <Text as="span">01 · Frame</Text>
                  <Text as="h3">Design the core loop</Text>
                  <Text>
                    Discover a nearby place, capture a photo, compete through
                    voting, and return as rankings refresh.
                  </Text>
                </div>
                <div>
                  <Text as="span">02 · Test</Text>
                  <Text as="h3">Observe three key tasks</Text>
                  <Text>
                    Participants found and voted at a waypoint, uploaded a
                    photo, and suggested a new location.
                  </Text>
                </div>
                <div>
                  <Text as="span">03 · Iterate</Text>
                  <Text as="h3">Make location visible</Text>
                  <Text>
                    The next prototype enlarged the map, clarified distance and
                    current location, and exposed safety information.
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
                Participants wanted to see their current position and better
                understand distance, proximity, and when an upload was allowed.
              </Text>
            </div>
            <div>
              <Text as="span">Finding 02</Text>
              <Text as="h3">Useful features needed clearer language</Text>
              <Text>
                “Save upload for later,” “shots,” and ranking labels did not
                consistently communicate what would happen next.
              </Text>
            </div>
            <div>
              <Text as="span">Finding 03</Text>
              <Text as="h3">Trust was part of the experience</Text>
              <Text>
                Both participants asked how new waypoints, photo authenticity,
                moderation, and location safety would be verified.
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
                The redesigned explore screen gives the map priority and makes
                current location and waypoint distance easier to understand.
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
                A photo-centered waypoint view separates voting from upload
                actions while keeping the place visible.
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
                The expanded suggestion flow adds location context, a reference
                photo, and clearer expectations for review.
              </figcaption>
            </figure>
          </div>

          <div className="design-implication">
            <Text as="span" className="eyebrow">
              The iteration
            </Text>
            <Text as="h2">
              The map became the interface—not just its background.
            </Text>
            <Text>
              The high-fidelity direction reduced oversized headings, expanded
              the map, clarified proximity states, and added safety, moderation,
              reporting, and saved-upload flows around the core photography
              experience.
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
                Designing media tracking for people who don’t want another task
              </Text>
            </div>
            <Text className="case-lede">
              Three rounds of research shaped Mosaic, a mobile concept for
              organizing and reflecting on books, films, music, shows, and
              games.
            </Text>
          </div>

          <div className="case-facts" aria-label="Study overview">
            <div>
              <Text as="span">Role</Text>
              <Text>Research and design</Text>
            </div>
            <div>
              <Text as="span">Team</Text>
              <Text>4 researchers and designers</Text>
            </div>
            <div>
              <Text as="span">Participants</Text>
              <Text>13 across 3 rounds</Text>
            </div>
            <div>
              <Text as="span">Outcome</Text>
              <Text>94.5 mean SUS score</Text>
            </div>
          </div>

          <div className="case-narrative" id="mosaic-web-version">
            <div className="case-sidebar">
              <Text as="span" className="eyebrow">
                My role
              </Text>
              <Text>
                I worked across research and design with a four-person team,
                contributing to competitive analysis, interviews, synthesis,
                prototyping, usability testing, iteration, and reporting.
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
              <Text as="h2">The research challenge</Text>
              <Text>
                People already save and organize media in passive ways that
                require almost no effort. We needed to understand what could
                make active tracking and reflection feel worthwhile rather than
                becoming another obligation.
              </Text>

              <div className="metric-row">
                <div>
                  <Text as="strong">3</Text>
                  <Text>User interviews</Text>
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
                  <Text as="span">01 · Understand</Text>
                  <Text as="h3">Study existing behavior</Text>
                  <Text>
                    Interviews explored tracking habits, reflection, lists, and
                    how people discover new media.
                  </Text>
                </div>
                <div>
                  <Text as="span">02 · Test</Text>
                  <Text as="h3">Find structural friction</Text>
                  <Text>
                    Low-fidelity testing exposed gaps in onboarding,
                    discoverability, and core task flows.
                  </Text>
                </div>
                <div>
                  <Text as="span">03 · Iterate</Text>
                  <Text as="h3">Evaluate the redesign</Text>
                  <Text>
                    A second test measured whether the high-fidelity revision
                    better matched user expectations.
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
                nothing.
              </Text>
            </div>
            <div>
              <Text as="span">Research insight 02</Text>
              <Text as="h3">Reflection has value, but little motivation</Text>
              <Text>
                People liked the idea of remembering their thoughts, yet the
                effort of writing often outweighed the perceived benefit.
              </Text>
            </div>
            <div>
              <Text as="span">Research insight 03</Text>
              <Text as="h3">Lists and trusted people support discovery</Text>
              <Text>
                Participants were confident list-makers and relied more on
                friends and social channels than aggregated review platforms.
              </Text>
            </div>
          </div>

          <div className="finding-callout mosaic-finding">
            <Text as="span">The iteration</Text>
            <Text as="h2">
              We fixed the major structural problems. Motivation remained the
              harder research question.
            </Text>
            <Text>
              Round one showed that users left onboarding without a clear mental
              model and struggled to discover the Add Entry flow. After revising
              onboarding, moving key actions, and clarifying controls, all
              high-fidelity participants understood the product and completed
              the core tasks.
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
                New introductory screens clarified Mosaic’s purpose before
                account creation.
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
                Shelf controls were revised after users struggled to discover
                the original view toggle.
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
                The reflection flow was simplified, while motivation to write
                remained an opportunity for future research.
              </figcaption>
            </figure>
          </div>

          <div className="recommendation-block">
            <Text as="h2" className="eyebrow">
              What the next iteration needs
            </Text>
            <div className="recommendation-grid">
              <div>
                <Text as="span">01</Text>
                <Text as="h3">Reduce onboarding commitment</Text>
                <Text>
                  Simplify or de-emphasize preference selection and make
                  skipping clearly available.
                </Text>
              </div>
              <div>
                <Text as="span">02</Text>
                <Text as="h3">Support more than one mental model</Text>
                <Text>
                  Improve Add Entry discoverability and offer contextual entry
                  points where users already look.
                </Text>
              </div>
              <div>
                <Text as="span">03</Text>
                <Text as="h3">Study motivation, not only usability</Text>
                <Text>
                  Explore lighter-weight reflection and integrations that make
                  tracking feel valuable enough to sustain.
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
                <ul>
                  <li>
                    Conducted qualitative coding of audiovisual media using a
                    structured accessibility research codebook.
                  </li>
                  <li>
                    Reviewed and synthesized academic literature to inform
                    research decisions and coding practices.
                  </li>
                  <li>
                    Contributed to a research manuscript investigating
                    multimedia accessibility barriers; submission pending.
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
                    Designed a gamified, location-based photography platform to
                    support local discovery and engagement.
                  </li>
                  <li>
                    Tested three workflows with two participants; all six task
                    attempts succeeded, while location requirements and saved
                    uploads caused confusion.
                  </li>
                  <li>
                    Translated findings into map and navigation refinements,
                    clearer proximity indicators, and privacy disclosures
                    across three design iterations.
                  </li>
                  <li>
                    Developed responsive, interactive high-fidelity prototypes
                    for standard and widescreen mobile layouts.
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
                    Collaborated in a remote four-person team and evaluated
                    Goodreads and Letterboxd to inform product design.
                  </li>
                  <li>
                    Tested three workflows with five participants, identifying
                    issues with product comprehension and feature
                    discoverability.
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
                    Conducted remote usability testing with five participants
                    across three core website workflows.
                  </li>
                  <li>
                    Identified 0% task success for volunteer registration
                    versus 100% for donations and support-group discovery.
                  </li>
                  <li>
                    Recommended changes to improve volunteer form
                    discoverability, donation pathways, and website navigation.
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
                  <strong>Research and analysis:</strong> Qualitative coding,
                  affinity mapping, statistical analysis, and research
                  synthesis
                </Text>
                <Text>
                  <strong>Design and accessibility:</strong> User-centered
                  design, accessibility research, and interactive prototyping
                </Text>
                <Text>
                  <strong>Tools:</strong> Figma, Axure, Qualtrics,
                  HTML/CSS/JavaScript, Microsoft Office, and Google Workspace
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
