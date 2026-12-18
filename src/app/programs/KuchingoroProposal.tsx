import Image from "next/image";
import { Section, SectionEyebrow } from "@/components/ui";

// RRHI Drive / IDP Camp Visit Photos / New Kuchingoro. Keep the visit
// photographs together, separate from the proposed activities below.
const visit = [
  { file: "camp", alt: "A red earth path between corrugated metal buildings at New Kuchingoro IDP Camp." },
  { file: "clinic", alt: "A blue shade canopy over the entrance to the clinic." },
  { file: "water", alt: "Two black water storage tanks on a raised platform beside the buildings." },
];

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
    <Section background="ivory" id="new-kuchingoro" aria-labelledby="kuchingoro-title">
      <div className="visit-layout">
        <div>
          <SectionEyebrow>Proposed projects</SectionEyebrow>
          <h2 id="kuchingoro-title" className="rr-title-chapter mt-5 font-display font-medium">
            New Kuchingoro IDP Camp
          </h2>
          <p className="mt-5 text-ink-muted">
            These four activities are proposals for New Kuchingoro, not completed projects.
          </p>
        </div>
        <figure>
        <div className="grid grid-cols-2 gap-2 md:aspect-[2/1] md:grid-cols-[2fr_1fr] md:grid-rows-2 md:gap-4">
          {visit.map(({ file, alt }, index) => (
            <Image
              key={file}
              src={`/images/kuchingoro-${file}.jpeg`}
              width={1080}
              height={810}
              alt={alt}
              sizes={index === 0
                ? "(min-width: 1120px) 580px, (min-width: 768px) 65vw, 100vw"
                : "(min-width: 1120px) 290px, (min-width: 768px) 33vw, 50vw"}
              className={index === 0
                ? "col-span-2 h-auto w-full object-cover md:col-span-1 md:row-span-2 md:h-full md:min-h-0"
                : "h-auto w-full object-cover md:h-full md:min-h-0"}
            />
          ))}
        </div>
        <figcaption className="mt-3 text-sm text-ink-muted">
            Camp visit · Grounds, clinic entrance and water tanks
          </figcaption>
        </figure>
      </div>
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
    </Section>
  );
}
