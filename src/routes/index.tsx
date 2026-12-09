import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Bot,
  Cloud,
  Code2,
  Database,
  Layers3,
  Menu,
  MonitorSmartphone,
  Palette,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import consultantPortrait from "@/assets/sdc-consultant.png.asset.json";

const CONTACT_EMAIL = "hello@samraatdigital.com";

const navigation = [
  { label: "Services", href: "#services" },
  { label: "Our approach", href: "#approach" },
  { label: "Founders", href: "#team" },
  { label: "About SDC", href: "#about" },
];

const services: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Custom software",
    description: "Purpose-built web platforms and business tools that fit the way your team works.",
    icon: Code2,
  },
  {
    title: "Websites & e-commerce",
    description: "Fast, accessible websites and online stores made to turn attention into action.",
    icon: Layers3,
  },
  {
    title: "Mobile applications",
    description: "Helpful, intuitive mobile experiences for customers and teams on the move.",
    icon: MonitorSmartphone,
  },
  {
    title: "Graphic design & branding",
    description: "Visual identities, campaign graphics, and everyday creative that feels like you.",
    icon: Palette,
  },
  {
    title: "UI/UX & product design",
    description: "Clear journeys, thoughtful interfaces, and prototypes grounded in real user needs.",
    icon: Sparkles,
  },
  {
    title: "IT consulting",
    description: "Practical technical guidance to help you choose the right next step with confidence.",
    icon: Blocks,
  },
  {
    title: "Cloud & DevOps",
    description: "Reliable cloud foundations, smoother releases, and infrastructure that can grow.",
    icon: Cloud,
  },
  {
    title: "Security & support",
    description: "Security-minded reviews, maintenance, troubleshooting, and ongoing technical care.",
    icon: ShieldCheck,
  },
  {
    title: "Automation & data",
    description: "Connected workflows, useful reporting, and automation that gives time back to people.",
    icon: Bot,
  },
  {
    title: "Modernization & maintenance",
    description: "Improve existing software, fix what slows you down, and keep essential systems healthy.",
    icon: Wrench,
  },
  {
    title: "Database solutions",
    description: "Thoughtful data structures and dependable integrations for the work behind the screen.",
    icon: Database,
  },
];

const projectSteps = [
  {
    number: "01",
    title: "Listen",
    description: "We learn about your goals, your people, and what is getting in the way.",
  },
  {
    number: "02",
    title: "Shape",
    description: "Together we agree on a clear plan, useful milestones, and the right scope.",
  },
  {
    number: "03",
    title: "Build",
    description: "We design, develop, and refine with regular feedback along the way.",
  },
  {
    number: "04",
    title: "Support",
    description: "After launch, we help you keep improving as your needs change.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Samraat Digital Collective | IT, Software & Design" },
      {
        name: "description",
        content:
          "Samraat Digital Collective brings software development, IT consulting, graphic design, and digital services together under one roof.",
      },
      {
        property: "og:title",
        content: "Samraat Digital Collective | IT, Software & Design",
      },
      {
        property: "og:description",
        content:
          "Practical technology, thoughtful design, and IT consulting for businesses ready to move forward.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function SdcLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <a
      aria-label="Samraat Digital Collective home"
      className={`inline-flex items-center gap-3 ${inverse ? "text-primary-foreground" : "text-foreground"}`}
      href="#top"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-sm border border-current/20">
        <svg aria-hidden="true" className="size-8" viewBox="0 0 42 42" fill="none">
          <path
            d="M21 3.8 37.2 13v16L21 38.2 4.8 29V13L21 3.8Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <path
            d="M27.8 14.8c-1.6-1.6-3.8-2.4-6.6-2.4-4.1 0-6.6 1.8-6.6 4.7 0 2.7 2.2 4.1 6.5 4.6l1.8.2c3.5.4 5.2 1.6 5.2 4 0 3-2.7 4.8-7 4.8-3.1 0-5.8-1-7.9-3"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="2.3"
          />
          <circle className="fill-brand-lime" cx="29.5" cy="13.5" r="3.1" />
          <circle className="fill-brand-coral" cx="12.4" cy="29.8" r="1.8" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-display text-sm font-semibold sm:text-base">Samraat Digital</span>
        <span className="mt-1 block text-xs text-current/70">Collective · SDC</span>
      </span>
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const revealNodes = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    document.documentElement.classList.add("motion-ready");

    if (!("IntersectionObserver" in window)) {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" },
    );

    revealNodes.forEach((node) => observer.observe(node));
    const fallback = window.setTimeout(() => {
      revealNodes.forEach((node) => node.classList.add("is-visible"));
    }, 1800);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  const handleInquiry = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const service = String(formData.get("service") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent(`Project inquiry for SDC — ${name}`);
    const body = encodeURIComponent(
      `Hello SDC,\n\n${message}\n\nService of interest: ${service}\nMy email: ${email}`,
    );

    setSubmitted(true);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="overflow-hidden bg-background text-foreground">
      <section
        aria-labelledby="hero-title"
        className="relative isolate flex min-h-[42rem] items-end overflow-hidden bg-primary text-primary-foreground md:min-h-[48rem]"
        id="top"
      >
        <img
          alt="IT consultant in a sunlit outdoor setting"
          className="sdc-hero__image"
          decoding="async"
          fetchPriority="high"
          src={consultantPortrait.url}
        />
        <div aria-hidden="true" className="sdc-hero__scrim absolute inset-0" />
        <div className="absolute inset-x-0 top-0 z-20 border-b border-primary-foreground/15">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8 md:py-5">
            <SdcLogo inverse />
            <nav aria-label="Main navigation" className="hidden items-center gap-8 md:flex">
              {navigation.map((item) => (
                <a
                  className="text-sm font-medium text-primary-foreground/85 transition-colors hover:text-brand-lime"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
              <Button
                asChild
                className="rounded-sm bg-brand-lime text-primary hover:bg-brand-lime/90"
                size="sm"
              >
                <a href="#contact">
                  Start a project <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
            </nav>
            <Button
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              className="text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              size="icon"
              title={menuOpen ? "Close navigation" : "Open navigation"}
              variant="ghost"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
          {menuOpen ? (
            <nav aria-label="Mobile navigation" className="border-t border-primary-foreground/15 bg-primary px-5 py-4 md:hidden">
              <div className="mx-auto flex max-w-7xl flex-col gap-1">
                {navigation.map((item) => (
                  <a
                    className="rounded-sm px-3 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-foreground/10"
                    href={item.href}
                    key={item.href}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <Button
                  asChild
                  className="mt-2 justify-between rounded-sm bg-brand-lime text-primary hover:bg-brand-lime/90"
                >
                  <a href="#contact" onClick={() => setMenuOpen(false)}>
                    Start a project <ArrowUpRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
            </nav>
          ) : null}
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-14 pt-36 md:px-8 md:pb-20 md:pt-44">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-700">
            <p className="mb-6 inline-flex items-center gap-3 text-sm font-semibold text-primary-foreground/90">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-lime" />
              Strategy · design · technology
            </p>
            <h1
              className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-primary-foreground sm:text-6xl md:text-7xl"
              id="hero-title"
            >
              Samraat Digital Collective
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-primary-foreground/85 sm:text-xl">
              Thoughtful software, standout design, and practical IT guidance for businesses ready
              to move forward.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
                asChild
                className="rounded-sm bg-brand-lime px-5 text-primary hover:bg-brand-lime/90"
                size="lg"
              >
                <a href="#contact">
                  Let’s build something <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                className="rounded-sm border-primary-foreground/35 bg-primary/20 px-5 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
                size="lg"
                variant="outline"
              >
                <a href="#services">
                  Explore services <ArrowDown aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-primary-foreground/25 pt-5 text-sm text-primary-foreground/85 sm:mt-16">
            <span className="inline-flex items-center gap-2">
              <strong className="font-display text-xl text-brand-lime">5+</strong>
              years of IT consulting experience
            </span>
            <span className="hidden h-5 w-px bg-primary-foreground/30 sm:block" />
            <span>One team for technology, design, and delivery</span>
          </div>
        </div>
      </section>

      <section aria-labelledby="services-title" className="bg-background py-20 sm:py-24" id="services">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end" data-reveal>
            <div>
              <p className="mb-4 text-sm font-semibold text-primary">What we do</p>
              <h2 className="max-w-xl font-display text-4xl font-semibold leading-tight sm:text-5xl" id="services-title">
                Everything digital, thoughtfully connected.
              </h2>
            </div>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground md:justify-self-end">
              From a first idea to long-term support, SDC brings the right mix of technical thinking
              and creative craft to every project.
            </p>
          </div>

          <div className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className="border-t border-border py-7" data-reveal key={service.title}>
                  <div className="flex items-start justify-between gap-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-secondary text-primary">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className={`font-display text-sm ${index % 4 === 3 ? "text-brand-coral" : "text-muted-foreground"}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 max-w-sm text-sm leading-6 text-muted-foreground">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-title" className="bg-secondary py-20 sm:py-24" id="about">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-2 md:items-center md:gap-20 md:px-8">
          <div data-reveal>
            <p className="mb-4 text-sm font-semibold text-primary">A better kind of tech partner</p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl" id="about-title">
              Built around your real-world goals.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-7 text-muted-foreground" data-reveal>
            <p>
              Good technology should make work feel clearer, not more complicated. We bring
              consulting, software development, design, and ongoing care into one connected
              partnership.
            </p>
            <p>
              That means honest conversations, practical choices, and thoughtful delivery at every
              stage—from the first sketch to what comes next.
            </p>
            <a
              className="inline-flex items-center gap-2 pt-2 font-semibold text-primary transition-colors hover:text-brand-coral"
              href="#approach"
            >
              See how we work <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="approach-title" className="bg-background py-20 sm:py-24" id="approach">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl" data-reveal>
            <p className="mb-4 text-sm font-semibold text-primary">A clear path from idea to impact</p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl" id="approach-title">
              Good work starts with a good conversation.
            </h2>
          </div>
          <div className="mt-12 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {projectSteps.map((step) => (
              <article className="border-t border-border py-6" data-reveal key={step.number}>
                <p className="font-display text-3xl font-semibold text-brand-coral">{step.number}</p>
                <h3 className="mt-5 font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="team-title" className="bg-primary py-20 text-primary-foreground sm:py-24" id="team">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-20 md:px-8">
          <div data-reveal>
            <p className="mb-4 text-sm font-semibold text-brand-lime">The people behind SDC</p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl" id="team-title">
              Two founders. One shared vision.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-primary-foreground/75">
              Samraat Digital Collective is built by its founders to bring reliable technology and
              creative problem-solving closer together.
            </p>
          </div>
          <div className="divide-y divide-primary-foreground/20 border-y border-primary-foreground/20" data-reveal>
            <FounderRow initials="DD" name="Dilkush Dwevidi" number="01" />
            <FounderRow initials="ST" name="Sahil Tiwari" number="02" />
            <div className="flex items-center gap-4 py-6 sm:gap-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-primary-foreground/10 text-sm font-semibold text-brand-lime">
                5+
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-semibold">IT consulting experience</p>
                <p className="mt-1 text-sm text-primary-foreground/65">
                  An experienced consultant with more than five years in IT.
                </p>
              </div>
              <span aria-hidden="true" className="hidden text-brand-lime sm:block">
                <Sparkles className="size-5" />
              </span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="bg-background py-20 sm:py-24" id="contact">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:gap-20 md:px-8">
          <div data-reveal>
            <p className="mb-4 text-sm font-semibold text-primary">Let’s make your next move</p>
            <h2 className="font-display text-4xl font-semibold leading-tight sm:text-5xl" id="contact-title">
              Have a project in mind?
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
              Tell us what you are working on. We’ll start with a conversation and find a clear way
              forward together.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-lime" />
              Software · design · consulting · support
            </div>
          </div>

          <form className="space-y-5" data-reveal onSubmit={handleInquiry}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium" htmlFor="contact-name">
                Your name
                <input
                  autoComplete="name"
                  className="mt-2 block h-12 w-full rounded-sm border border-input bg-background px-3 text-base font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                  id="contact-name"
                  name="name"
                  placeholder="Name"
                  required
                />
              </label>
              <label className="block text-sm font-medium" htmlFor="contact-email">
                Your email
                <input
                  autoComplete="email"
                  className="mt-2 block h-12 w-full rounded-sm border border-input bg-background px-3 text-base font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                  id="contact-email"
                  name="email"
                  placeholder="you@company.com"
                  required
                  type="email"
                />
              </label>
            </div>
            <label className="block text-sm font-medium" htmlFor="contact-service">
              What can we help with?
              <select
                className="mt-2 block h-12 w-full rounded-sm border border-input bg-background px-3 text-base font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                defaultValue=""
                id="contact-service"
                name="service"
                required
              >
                <option disabled value="">
                  Choose a service
                </option>
                {services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Not sure yet">Not sure yet</option>
              </select>
            </label>
            <label className="block text-sm font-medium" htmlFor="contact-message">
              A little about your project
              <textarea
                className="mt-2 block min-h-32 w-full resize-y rounded-sm border border-input bg-background px-3 py-3 text-base font-normal text-foreground outline-none transition focus-visible:ring-2 focus-visible:ring-ring"
                id="contact-message"
                name="message"
                placeholder="What would you like to make or improve?"
                required
                rows={4}
              />
            </label>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button className="rounded-sm px-5" size="lg" type="submit">
                Prepare inquiry <ArrowUpRight aria-hidden="true" />
              </Button>
              {submitted ? (
                <p aria-live="polite" className="text-sm text-muted-foreground">
                  Your email draft is ready—finish sending it in your mail app.
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </section>

      <footer className="bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-7 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <SdcLogo />
          <p className="text-sm text-muted-foreground">© Samraat Digital Collective. All rights reserved.</p>
          <a className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-brand-coral" href="#top">
            Back to top <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </div>
      </footer>
    </main>
  );
}

function FounderRow({ initials, name, number }: { initials: string; name: string; number: string }) {
  return (
    <div className="flex items-center gap-4 py-6 sm:gap-6">
      <span className="grid size-12 shrink-0 place-items-center rounded-sm bg-primary-foreground/10 font-display text-sm font-semibold text-brand-lime">
        {initials}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="font-display text-lg font-semibold">{name}</h3>
        <p className="mt-1 text-sm text-primary-foreground/65">Co-founder</p>
      </div>
      <span className="font-display text-sm text-primary-foreground/55">{number}</span>
    </div>
  );
}