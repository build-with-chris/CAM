import Image from 'next/image';
import { site } from '@/content/site';

/** Hinweis auf die Agentur hinter der Seite. Steht im dunklen Footer, daher die helle Bildmarke. */
export function SiteCredit() {
  const { credit } = site.footer;
  return (
    <p className="flex items-center gap-[0.6em] text-[0.8rem] leading-[1.4]">
      <Image
        src="/images/logos/artist-webdesign-mark-light.webp"
        alt=""
        width={520}
        height={320}
        sizes="48px"
        className="h-[1.75em] w-auto"
      />
      <span>
        {credit.einleitung}{' '}
        <a
          href={credit.href}
          target="_blank"
          rel="noopener"
          className="font-semibold text-white underline underline-offset-[0.2em]"
        >
          {credit.name}
        </a>
        <br />
        <span>{credit.zusatz}</span>
      </span>
    </p>
  );
}
