import type { Metadata } from "next";
import { EditorialClose, InteriorShell } from "@/components/interior";
import { Section, SectionEyebrow } from "@/components/ui";
import { programsPage } from "@/content/siteContent";
import { BriefLinks } from "./BriefLinks";
import { Plus } from "lucide-react";
import { KuchingoroProposal } from "./KuchingoroProposal";

export const metadata: Metadata = {
  title: programsPage.metadata.title,
  description: programsPage.metadata.description,
  alternates: {
    canonical: programsPage.metadata.canonical,
  },
  openGraph: {
    title: programsPage.metadata.openGraphTitle,
    description: programsPage.metadata.description,
    url: programsPage.metadata.canonical,
    type: "website",
  },
};

export default function ProgramsPage() {
  return (
    <InteriorShell>
      <Section
        background="parchment"
        pad="roomy"
        aria-labelledby="programs-page-heading"
      >
        <div className="programme-intro">
          <div>
            <SectionEyebrow>{programsPage.intro.eyebrow}</SectionEyebrow>
            <h1 id="programs-page-heading" className="rr-title-page mt-4 font-display font-medium text-ink">
              Our programmes
            </h1>
            <p className="mt-5 max-w-[52ch] leading-relaxed text-ink-muted">
              {programsPage.intro.statusValue} We’re exploring how health, learning,
              livelihoods and local support can work together in one community.
            </p>
          </div>
          <nav aria-label="Explore programmes">
            <a href="#new-kuchingoro">New Kuchingoro proposals <span aria-hidden>↓</span></a>
            <a href="#briefs">Explore all four areas <span aria-hidden>↓</span></a>
          </nav>
        </div>
      </Section>
      <KuchingoroProposal />

      <Section background="cream" pad="tight" id="briefs" className="briefs">
        <BriefLinks />
        <h2 className="rr-title-section font-display font-medium">{programsPage.intro.indexLabel}</h2>
        <p className="mt-4 max-w-[68ch] text-ink-muted">{programsPage.intro.statusBody}</p>
        <div className="mt-8">
          {programsPage.areas.map((area) => (
            <details key={area.slug} id={area.slug} className="rr-working-folio">
              <summary>
                <span className="field-label">{area.eyebrow}</span>
                <span className="brief-title">{area.heading}</span>
                <Plus aria-hidden />
              </summary>
              <p className="max-w-[60ch] text-ink-muted">{area.intro}</p>

              <dl className="mt-10 grid min-w-0 border-y border-line xl:ml-[16.666%] xl:mt-12 xl:grid-cols-12">
                <div className="rr-working-folio__field border-b border-line py-6 xl:col-span-8 xl:border-r xl:pr-8 xl:py-8">
                  <dt className="font-mono text-[0.6875rem] uppercase leading-[1.55] tracking-[0.13em] text-walnut">
                    {programsPage.fields.mayInclude}
                  </dt>
                  <dd className="mt-4 max-w-[64ch] font-sans text-base leading-[1.78] text-ink-muted">
                    {area.mayInclude}
                  </dd>
                </div>

                <div className="rr-working-folio__field border-b border-line py-6 xl:col-span-4 xl:pl-8 xl:py-8">
                  <dt className="font-mono text-[0.6875rem] uppercase leading-[1.55] tracking-[0.13em] text-walnut">
                    {programsPage.fields.structures}
                  </dt>
                  <dd className="mt-4 max-w-[42ch] font-sans text-[0.9375rem] leading-[1.75] text-ink-muted">
                    {area.structures}
                  </dd>
                </div>

                <div className="rr-working-folio__field border-b border-line py-6 xl:col-span-12 xl:grid xl:grid-cols-12 xl:gap-x-8 xl:py-7">
                  <dt className="font-mono text-[0.6875rem] uppercase leading-[1.55] tracking-[0.13em] text-walnut xl:col-span-3">
                    {programsPage.fields.connects}
                  </dt>
                  <dd className="mt-4 max-w-[68ch] font-sans text-[0.9375rem] leading-[1.75] text-ink-muted xl:col-span-8 xl:col-start-5 xl:mt-0">
                    {area.connects}
                  </dd>
                </div>

                <div className="rr-working-folio__field border-l-2 border-walnut/45 py-6 pl-5 xl:col-span-12 xl:grid xl:grid-cols-12 xl:gap-x-8 xl:py-7 xl:pl-6">
                  <dt className="font-mono text-[0.6875rem] uppercase leading-[1.55] tracking-[0.13em] text-walnut xl:col-span-3">
                    {programsPage.fields.learn}
                  </dt>
                  <dd className="mt-4 max-w-[68ch] font-sans text-base leading-[1.78] text-ink xl:col-span-8 xl:col-start-5 xl:mt-0">
                    {area.learn}
                  </dd>
                </div>
              </dl>
            </details>
          ))}
        </div>
      </Section>

      <Section
        background="parchment"
        pad="tight"
        className="rr-program-commitments"
        aria-labelledby="program-commitments-heading"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-x-8">
          <div className="lg:col-span-4">
            <SectionEyebrow>
              {programsPage.commitments.eyebrow}
            </SectionEyebrow>
            <h2
              id="program-commitments-heading"
              className="rr-title-section mt-4 max-w-[16ch] font-display font-medium text-ink"
            >
              {programsPage.commitments.heading}
            </h2>
            <p className="mt-6 max-w-[38ch] font-sans text-base leading-[1.75] text-ink-muted">
              {programsPage.commitments.intro}
            </p>
          </div>

          <ol className="border-t border-walnut/30 lg:col-start-6 lg:col-span-7">
            {programsPage.commitments.entries.map((entry, index) => (
              <li
                key={entry.title}
                className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-b border-line py-5 md:py-6 xl:grid-cols-12 xl:gap-x-6"
              >
                <span className="pt-1 font-mono text-[0.6875rem] text-walnut xl:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[1.25rem] font-medium leading-[1.25] text-ink xl:col-span-3">
                  {entry.title}
                </h3>
                <p className="col-start-2 mt-2 max-w-[45ch] font-sans text-sm leading-[1.75] text-ink-muted xl:col-span-8 xl:col-start-auto xl:mt-0">
                  {entry.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <EditorialClose
        heading={programsPage.close.heading}
        body={programsPage.close.body}
        primaryCta={programsPage.close.primaryCta}
        secondaryCta={programsPage.close.secondaryCta}
      />
    </InteriorShell>
  );
}
