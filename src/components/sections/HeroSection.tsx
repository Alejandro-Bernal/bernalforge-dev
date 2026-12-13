import { Container } from "@/components/Container";
import { ForgeAperture } from "@/components/ForgeAperture";
import { Icon } from "@/components/Icon";
import { SubjectLink } from "@/components/SubjectLink";
import { ButtonLink, buttonClass } from "@/components/ui";

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="bg-stars pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <ForgeAperture className="absolute left-1/2 top-1/2 size-[min(150vw,860px)] -translate-x-1/2 -translate-y-1/2 opacity-90" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-bg to-transparent" aria-hidden="true" />

      <Container className="relative flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center py-24 text-center sm:py-32">
        <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-bg/60 px-3.5 py-1.5 font-mono text-[0.6rem] font-medium uppercase tracking-[0.12em] text-accent backdrop-blur sm:text-xs sm:tracking-[0.18em]">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          Free 1-hour virtual consultation · Always
        </p>

        <h1 id="hero-title" className="mt-8 max-w-4xl font-display text-[2.6rem] font-semibold leading-[1.05] tracking-tight text-text sm:text-6xl lg:text-7xl">
          Software, <span className="text-molten">forged</span> in the heart of a dying star.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-text-muted sm:text-xl">
          Custom web, mobile, and AI software, forged for production. Senior engineering, built directly with the founder.
        </p>

        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <SubjectLink subject="free-consultation" className={buttonClass("primary", "px-6 py-3 text-base")}>
            <Icon name="video" className="size-5" /> Book Your Free 1-Hr Consult
          </SubjectLink>
          <ButtonLink href="/#built" variant="secondary" className="px-6 py-3 text-base">
            See What We&apos;ve Built <Icon name="arrow" className="size-4" />
          </ButtonLink>
        </div>

        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.18em] text-text-muted">
          <li>Web</li>
          <li aria-hidden="true" className="text-accent">◆</li>
          <li>Mobile</li>
          <li aria-hidden="true" className="text-accent">◆</li>
          <li>AI</li>
          <li aria-hidden="true" className="text-accent">◆</li>
          <li>DevOps</li>
        </ul>
      </Container>
    </section>
  );
}
