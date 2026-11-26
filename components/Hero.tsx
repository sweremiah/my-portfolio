import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Camera,
  Code2,
  FileText,
  Mail,
  MapPin,
} from "lucide-react";
import AskAI from "@/components/AskAI";
import ContactChannels, { type ChannelCell } from "@/components/ContactChannels";
import CopyEmailButton from "@/components/CopyEmailButton";
import ExperienceAccordion from "@/components/ExperienceAccordion";
import GitHubActivity from "@/components/GitHubActivity";
import ClientContributionHeatmap from "@/components/ClientContributionHeatmap";
import LocalTime from "@/components/LocalTime";
import MotionReveal from "@/components/MotionReveal";
import ProjectList from "@/components/ProjectList";
import StackExplorer from "@/components/StackExplorer";
import StackRolodex from "@/components/StackRolodex";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { profile, projects, selectedProjects } from "@/data/portfolio";
import { cn } from "@/lib/cn";

export default function Hero() {
  const contactCells: ChannelCell[] = [
    {
      id: "email",
      label: "Email",
      handle: profile.email,
      copyText: profile.email,
      href: `mailto:${profile.email}`,
      shortcut: "e",
      icon: <Mail size={15} aria-hidden="true" />,
    },
    {
      id: "github",
      label: "GitHub",
      handle: "@theJeremiahManalang",
      href: profile.github,
      icon: <Code2 size={15} aria-hidden="true" />,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "in/jeremiah-manalang",
      href: profile.linkedin,
      icon: <Briefcase size={15} aria-hidden="true" />,
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@mayajere_",
      href: profile.instagram,
      icon: <Camera size={15} aria-hidden="true" />,
    },
  ];

  return (
    <div>
      {/* Hero / Identity */}
      <section
        id="intro"
        className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-12"
        aria-labelledby="hero-heading"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-6">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface-subtle shadow-sm sm:h-24 sm:w-24">
            <Image
              src="/images/jeremiah-manalang.png"
              alt={profile.name}
              fill
              priority
              sizes="(max-width: 640px) 80px, 96px"
              className="object-cover object-top"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <Badge tone="pill">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.status}
              </Badge>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted">
                <MapPin size={11} aria-hidden="true" />
                {profile.location}
              </span>
              <LocalTime />
            </div>

            <h1
              id="hero-heading"
              className="mt-3.5 text-2xl font-semibold tracking-[-0.035em] text-ink sm:text-[32px] sm:leading-[1.15]"
              style={{ textWrap: "balance" }}
            >
              Software that makes everyday work simpler.
            </h1>

            <p className="mt-3 max-w-[60ch] text-[15px] leading-relaxed text-muted">
              {profile.tagline} {profile.about}
            </p>

            <p className="mt-2.5 text-sm text-muted">
              Currently at{" "}
              <Link
                href="/experiences#wilcon"
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                Wilcon Depot
              </Link>{" "}
              and{" "}
              <Link
                href="/experiences#devcon-manila"
                className="font-medium text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
              >
                DEVCON Manila
              </Link>
              .
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <CopyEmailButton
                email={profile.email}
                label="Copy email"
                variant="primary"
              />
              <Link
                href="/?tab=resume"
                className={cn(buttonVariants({ variant: "outline", size: "md" }))}
              >
                <FileText size={14} aria-hidden="true" />
                <span>Background & CV</span>
              </Link>
              <AskAI />
            </div>
          </div>
        </div>

        {/* Key metrics strip */}
        <dl className="card-surface mt-8 grid grid-cols-1 divide-y divide-line overflow-hidden rounded-lg sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-surface-subtle/35 px-4 py-3.5">
              <dt className="font-mono text-[11px] text-muted">{stat.label}</dt>
              <dd className="mt-1 flex items-baseline justify-between gap-2">
                <span className="font-mono text-xl font-medium tracking-tight text-ink tabular-nums">
                  {stat.value}
                </span>
                <span className="truncate text-[11px] text-muted">{stat.sub}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Building Lately */}
      <MotionReveal>
        <GitHubActivity />
      </MotionReveal>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Selected Projects */}
      <MotionReveal>
        <section
          id="selected-projects"
          className="scroll-mt-20 px-4 py-9 sm:px-6 sm:py-10"
          aria-labelledby="selected-heading"
        >
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="selected-heading"
              className="text-lg font-semibold tracking-[-0.025em] text-ink"
            >
              Selected work
            </h2>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              <span>All {projects.length} projects</span>
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <ProjectList projects={selectedProjects} />
        </section>
      </MotionReveal>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Experience */}
      <MotionReveal>
        <section
          id="experience"
          className="scroll-mt-20 px-4 py-9 sm:px-6 sm:py-10"
          aria-labelledby="work-heading"
        >
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="work-heading"
              className="text-lg font-semibold tracking-[-0.025em] text-ink"
            >
              Experience
            </h2>
            <Link
              href="/experiences"
              className="group inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              <span>All experience</span>
              <ArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          </div>
          <ExperienceAccordion />
        </section>
      </MotionReveal>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Interactive Tech Stack + Rolodex */}
      <MotionReveal>
        <section
          id="stack"
          className="scroll-mt-20 px-4 py-9 sm:px-6 sm:py-10"
          aria-labelledby="stack-heading"
        >
          <h2
            id="stack-heading"
            className="mb-4 text-lg font-semibold tracking-[-0.025em] text-ink"
          >
            Tech stack
          </h2>
          <StackRolodex />
          <StackExplorer />
        </section>
      </MotionReveal>

      <div className="hatch-divider" aria-hidden="true" />

      {/* GitHub Contributions (Circular Dot Calendar) */}
      <MotionReveal>
        <section
          id="contributions"
          className="scroll-mt-20 px-4 py-9 sm:px-6 sm:py-10"
          aria-labelledby="contributions-heading"
        >
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2
              id="contributions-heading"
              className="text-lg font-semibold tracking-[-0.025em] text-ink"
            >
              GitHub activity
            </h2>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-muted transition-colors hover:text-ink"
            >
              <span>@theJeremiahManalang</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
          <div className="card-surface rounded-lg bg-surface-subtle/30 p-4">
            <ClientContributionHeatmap />
          </div>
        </section>
      </MotionReveal>

      <div className="hatch-divider" aria-hidden="true" />

      {/* Contact Channels */}
      <MotionReveal>
        <section
          id="contact"
          className="scroll-mt-20 px-4 py-10 sm:px-6 sm:py-12"
          aria-labelledby="contact-heading"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="contact-heading"
                className="text-xl font-semibold tracking-[-0.03em] text-ink sm:text-2xl"
              >
                Let’s build something useful.
              </h2>
              <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-muted">
                Open to opportunities, collaborations, or conversations about
                enterprise software, automation, and connected hardware.
              </p>
            </div>
            <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted sm:inline-flex">
              Press
              <kbd className="rounded border border-line bg-surface-subtle px-1.5 py-0.5 text-[10px] font-medium text-ink">
                E
              </kbd>
              to copy email
            </span>
          </div>

          <ContactChannels channels={contactCells} />

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-muted">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-ink"
            >
              <Mail size={13} aria-hidden="true" />
              <span>Compose direct email</span>
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              <span>Open Résumé PDF</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </section>
      </MotionReveal>
    </div>
  );
}
