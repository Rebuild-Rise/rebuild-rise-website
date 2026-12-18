import { Section, SectionEyebrow } from "@/components/ui";
import { images, pillars } from "@/content/siteContent";
import { ArchivePlate } from "./ArchivePlate";

export function Pillars() {
  return (
    <Section id="programs" aria-labelledby="programs-heading" background="ivory">
      <div className="archive-index">
        <header>
          <SectionEyebrow>{pillars.eyebrow}</SectionEyebrow>
          <h2 id="programs-heading" className="rr-title-section font-display">
            Four areas of work
          </h2>
        </header>
        <ArchivePlate photo={images.volunteerPortrait} />
        <nav aria-labelledby="programs-heading">
          {pillars.cards.map((card, index) => (
            <a key={card.href} href={card.href} className="archive-entry">
              <span className="archive-number" aria-hidden>0{index + 1}</span>
              <div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </div>
              <span className="archive-arrow" aria-hidden>↗</span>
            </a>
          ))}
        </nav>
      </div>
    </Section>
  );
}
