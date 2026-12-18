import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui";
import { fieldworkArchive, hero, images } from "@/content/siteContent";

export function Hero() {
  const portrait = images[hero.documentary.imageKey];
  return (
    <section id="top" aria-labelledby="hero-heading" className="arrival">
      <Container>
        <div className="arrival-grid">
          <header>
            <p className="field-label">{hero.eyebrow}</p>
            <h1 id="hero-heading">We build<br />what stays<span>.</span></h1>
            <p className="arrival-copy">{hero.subhead}</p>
            <div className="arrival-actions">
              <Link href={hero.primaryCta.href}>
                {hero.primaryCta.label} <ArrowDown aria-hidden size={18} />
              </Link>
              <Link href={hero.secondaryCta.href}>
                {hero.secondaryCta.label} <ArrowUpRight aria-hidden size={18} />
              </Link>
            </div>
          </header>
          <figure>
            <div className="arrival-frame">
              <Image src={portrait.src} alt={portrait.alt} width={portrait.width}
                height={portrait.height} preload sizes="(max-width: 760px) 90vw, (max-width: 1120px) 44vw, 480px" />
            </div>
            <figcaption>
              <span>{fieldworkArchive.label}</span>
              <span>{fieldworkArchive.detail}</span>
              <span className="sr-only">{hero.documentary.provenance}</span>
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
