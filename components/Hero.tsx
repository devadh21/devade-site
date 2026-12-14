import Image from "next/image";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const projects = [
  {
    name: "Portfolio Platform",
    description:
      "A personal product showcase built to present work clearly, load fast, and make it easy for clients to take the next step.",
    outcome: "Clearer positioning",
    stack: ["Next.js", "TypeScript", "Tailwind"],
    href: "https://portfolio.devadh.site",
    external: true,
  },
  {
    name: "Product Interface Systems",
    description:
      "Reusable UI foundations that keep product screens consistent while leaving room for brand character and future growth.",
    outcome: "Faster shipping",
    stack: ["React", "Design systems", "Accessibility"],
    href: "mailto:hello@devadh.site?subject=Project%20inquiry",
    external: false,
  },
  {
    name: "Full-stack Web Apps",
    description:
      "From polished frontends to dependable backend flows, built with an emphasis on clarity, performance, and maintainability.",
    outcome: "Built to scale",
    stack: ["APIs", "Data flows", "Performance"],
    href: "mailto:hello@devadh.site?subject=Let%27s%20build%20something",
    external: false,
  },
];

const capabilities = [
  "Next.js product websites",
  "React interface development",
  "TypeScript application logic",
  "Scalable backend integration",
  "Responsive UI systems",
  "Performance-minded delivery",
];

const principles = [
  {
    title: "Useful first",
    text: "Design should make the next action obvious, not just look impressive.",
  },
  {
    title: "Built with care",
    text: "The details matter: typography, spacing, motion, and accessibility all shape trust.",
  },
  {
    title: "Ready to grow",
    text: "Clean structure makes it easier to evolve the product after launch.",
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/your-github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/your-linkedin" },
  { label: "Email", href: "mailto:hello@devadh.site" },
];

export default function Hero() {
  return (
    <div className="relative overflow-x-clip bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/88 backdrop-blur-md">
        <div className="container-shell flex min-h-20 items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3" aria-label="Devadh home">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-moss text-sm font-bold tracking-[0.08em] text-lime">
              D
            </span>
            <span className="display-type text-xl font-semibold tracking-[-0.02em] text-ink">
              devadh
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="mailto:hello@devadh.site?subject=Hello%20Devadh" className="btn-secondary !min-h-11 !px-4 !py-2.5 text-sm">
            Email me
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="relative pb-16 pt-12 md:pb-24 md:pt-20">
          <div className="absolute inset-x-0 top-0 -z-0 h-[34rem] bg-[radial-gradient(ellipse_at_top_left,_rgba(215,240,106,0.45),_transparent_45%),radial-gradient(ellipse_at_80%_20%,_rgba(35,71,61,0.12),_transparent_35%)]" />
          <div className="container-shell relative grid items-end gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="max-w-2xl">
              <p className="section-label reveal">Full-stack developer</p>
              <h1 className="display-type reveal reveal-delay-1 mt-6 max-w-[11ch] text-[clamp(2.9rem,8vw,5.6rem)] font-semibold leading-[0.92] tracking-[-0.04em] text-balance">
                Digital products,
                <span className="text-moss"> built with intent.</span>
              </h1>
              <p className="reveal reveal-delay-2 mt-7 max-w-xl text-lg leading-8 text-ink-muted md:text-[1.15rem]">
                I’m Devadh, a full-stack developer crafting modern web experiences
                that feel clear, fast, and trustworthy. From interface to
                infrastructure, every detail has a job.
              </p>

              <div className="reveal reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="mailto:hello@devadh.site?subject=Project%20inquiry"
                  className="btn-primary"
                >
                  Start a conversation
                  <span aria-hidden="true">→</span>
                </a>
                <a
                  href="https://portfolio.devadh.site"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  View portfolio
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-line pt-7 sm:max-w-md sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-ink-muted">Focus</dt>
                  <dd className="mt-2 text-base font-semibold text-ink">Web products</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-muted">Stack</dt>
                  <dd className="mt-2 text-base font-semibold text-ink">Next.js + TS</dd>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <dt className="text-sm text-ink-muted">Approach</dt>
                  <dd className="mt-2 text-base font-semibold text-ink">Quality & clarity</dd>
                </div>
              </dl>
            </div>

            <div className="reveal reveal-delay-2 relative">
              <div className="absolute -left-4 top-10 hidden h-28 w-28 rounded-full bg-lime/70 blur-2xl md:block" aria-hidden="true" />
              <div className="absolute -right-2 bottom-10 hidden h-36 w-36 rounded-full bg-moss/10 blur-2xl lg:block" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[2rem] border border-line bg-white/60 p-3 shadow-[0_24px_70px_rgba(23,24,22,0.10)]">
                <div className="flex items-center justify-between border-b border-line px-3 pb-3 pt-1">
                  <p className="text-xs font-semibold tracking-[0.14em] uppercase text-ink-muted">
                    Selected work preview
                  </p>
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#d7d7d1]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#c5cec8]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-moss/40" />
                  </div>
                </div>
                <div className="relative mt-3 overflow-hidden rounded-[1.25rem] bg-paper-warm">
                  <Image
                    src="/hero-image.webp"
                    alt="Preview of a Devadh portfolio interface on a dark canvas."
                    width={1536}
                    height={1024}
                    priority
                    sizes="(max-width: 1024px) 100vw, 46vw"
                    className="h-auto w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/10 via-transparent to-transparent" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 px-2 pb-1 pt-4">
                  <div>
                    <p className="text-sm font-semibold text-ink">Made for real users</p>
                    <p className="mt-1 text-sm text-ink-muted">Responsive, accessible, and considered.</p>
                  </div>
                  <p className="rounded-full bg-moss-soft px-3 py-2 text-xs font-semibold tracking-[0.08em] text-moss uppercase">
                    Available for projects
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="border-y border-line bg-paper-warm/55 py-20 md:py-28">
          <div className="container-shell">
            <div className="grid gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:items-end">
              <div>
                <p className="section-label">Selected work</p>
                <h2 id="work-heading" className="display-type mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                  Work that balances
                  <span className="text-moss"> polish and purpose.</span>
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-ink-muted md:justify-self-end md:text-lg">
                A small selection of the kinds of products I build. Each one is shaped
                around clarity, performance, and a smoother path for the people using it.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {projects.map((project, index) => (
                <a
                  key={project.name}
                  href={project.href}
                  target={project.external ? "_blank" : undefined}
                  rel={project.external ? "noopener noreferrer" : undefined}
                  className="project-card group"
                  aria-label={`${project.name} — ${project.external ? "visit project" : "discuss this project"}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-sm font-semibold tracking-[0.08em] text-ink-muted">
                      0{index + 1}
                    </p>
                    <span className="rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-semibold text-moss">
                      {project.outcome}
                    </span>
                  </div>
                  <h3 className="display-type mt-8 text-2xl font-semibold tracking-[-0.02em] text-ink">
                    {project.name}
                  </h3>
                  <p className="mt-4 text-base leading-7 text-ink-muted">
                    {project.description}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span key={item} className="tag">
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    {project.external ? "Visit project" : "Discuss this"}
                    <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="py-20 md:py-28">
          <div className="container-shell grid gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20">
            <div>
              <p className="section-label">About</p>
              <h2 id="about-heading" className="display-type mt-5 max-w-[10ch] text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                A practical eye for
                <span className="text-moss"> good software.</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-8 text-ink-muted md:text-lg">
                I build web products with the belief that good engineering and good
                design should feel like the same thing. The goal is simple: make
                something people understand quickly, trust easily, and enjoy using.
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-ink-muted md:text-lg">
                Whether it’s a landing page, a product interface, or a full-stack
                application, I focus on clean structure, thoughtful details, and
                results that hold up after launch.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="rounded-[1.75rem] border border-line bg-white/55 p-7 md:p-8">
                <p className="eyebrow">Capabilities</p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-base text-ink-muted">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-moss" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {principles.map((principle) => (
                  <div key={principle.title} className="rounded-[1.25rem] border border-line/80 bg-paper-warm/50 p-5">
                    <h3 className="text-base font-semibold text-ink">{principle.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-ink-muted">{principle.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading" className="pb-10 md:pb-14">
          <div className="container-shell">
            <div className="relative overflow-hidden rounded-[2rem] border border-moss/15 bg-moss px-7 py-10 text-paper md:px-12 md:py-14">
              <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-lime/15 blur-3xl" aria-hidden="true" />
              <div className="absolute bottom-0 left-1/3 h-40 w-40 rounded-full bg-white/5 blur-2xl" aria-hidden="true" />
              <div className="relative grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <div className="max-w-2xl">
                  <p className="text-sm font-bold tracking-[0.16em] uppercase text-lime/90">
                    Contact
                  </p>
                  <h2 id="contact-heading" className="display-type mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-6xl">
                    Let’s build something
                    <span className="text-lime"> worth using.</span>
                  </h2>
                  <p className="mt-6 max-w-xl text-base leading-8 text-[#d7e1dc] md:text-lg">
                    Have a project, idea, or role in mind? Send a message and I’ll get
                    back to you. The quickest way to reach me is by email.
                  </p>
                  <a
                    href="mailto:hello@devadh.site?subject=Project%20inquiry"
                    className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-lime underline decoration-lime/40 underline-offset-4 transition-colors hover:decoration-lime"
                  >
                    hello@devadh.site
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>

                <div className="flex flex-wrap gap-4 lg:justify-end">
                  <a
                    href="mailto:hello@devadh.site?subject=Project%20inquiry"
                    className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-lime px-7 py-4 text-base font-bold text-ink transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    Email me
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-8">
        <div className="container-shell flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2">
            <p className="display-type text-lg font-semibold text-ink">Devadh</p>
            <p className="text-sm text-ink-muted">Designed and built with care.</p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                {social.label}
              </a>
            ))}
          </div>

          <p className="text-sm text-ink-muted">© {new Date().getFullYear()} Devadh</p>
        </div>
      </footer>
    </div>
  );
}
