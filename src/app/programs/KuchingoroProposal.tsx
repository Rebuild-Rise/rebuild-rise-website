import { SectionEyebrow } from "@/components/ui";

const proposals = [
  {
    area: "Health",
    heading: "Learning for better health",
    body: "We propose sessions on preventing illness, with qualified clinicians reviewing the material. Referral pathways would help people find appropriate care when they need it.",
  },
  {
    area: "Education",
    heading: "A place to learn",
    body: "We propose supervised learning sessions with materials suited to learners’ needs. We still need to confirm what learners need and whether a suitable space is available.",
  },
  {
    area: "Women’s economic opportunity",
    heading: "Building women’s skills and confidence",
    body: "We propose practical skills training and financial education for women. Mentorship could help participants explore ways to use those skills to earn an income.",
  },
  {
    area: "Water assessment",
    heading: "Understanding water needs",
    body: "We propose a qualified assessment of the camp’s existing water infrastructure. The findings would guide any decision about whether repairs are needed and feasible.",
  },
];

export function KuchingoroProposal() {
  return (
    <section
      id="new-kuchingoro"
      aria-labelledby="kuchingoro-title"
      className="mt-16 scroll-mt-8 border-t border-walnut/30 pt-10 md:mt-20 md:pt-14"
    >
      <SectionEyebrow>Proposed projects</SectionEyebrow>
      <h2
        id="kuchingoro-title"
        className="rr-title-section mt-5 max-w-[26ch] text-balance font-display font-medium text-ink"
      >
        Where we hope to make a difference: New Kuchingoro IDP Camp
      </h2>
      <p className="mt-6 max-w-[62ch] font-sans text-base leading-[1.75] text-ink-muted">
        These four activities are proposals for New Kuchingoro, not completed projects.
      </p>
      <div className="mt-10 grid gap-x-10 md:grid-cols-2 lg:gap-x-16">
        {proposals.map(({ area, heading, body }, index) => (
          <article key={area} className="border-t border-line py-7 md:py-9">
            <p className="font-mono text-xs uppercase leading-relaxed tracking-[0.12em] text-walnut">
              0{index + 1} · {area}
            </p>
            <h3 className="mt-4 text-balance font-display text-2xl font-medium leading-tight text-ink">
              {heading}
            </h3>
            <p className="mt-3 max-w-[52ch] font-sans text-base leading-[1.75] text-ink-muted">
              {body}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
