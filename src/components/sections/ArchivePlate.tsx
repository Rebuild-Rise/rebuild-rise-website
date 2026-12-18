import Image from "next/image";
import type { SiteImage } from "@/content/siteContent";

export function ArchivePlate({
  photo,
  sizes = "(max-width: 760px) 100vw, (max-width: 1120px) 42vw, 460px",
  lead = false,
}: {
  photo: SiteImage;
  sizes?: string;
  lead?: boolean;
}) {
  return (
    <figure className="archive-plate">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        preload={lead}
      />
      <figcaption>
        <span>{photo.place}</span>
        <span>{photo.stamp}</span>
      </figcaption>
    </figure>
  );
}
