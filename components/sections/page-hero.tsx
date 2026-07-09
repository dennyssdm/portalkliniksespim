import Image from 'next/image';
import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';

type HeroAction = {
  href: string;
  label: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
};

export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  imagePosition = 'center',
  actions = [],
}: {
  eyebrow: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition?: string;
  actions?: HeroAction[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-polriBrown text-white">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        style={{ objectPosition: imagePosition }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-polriBrown via-polriBrown/88 to-polriBrown/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-polriBlack/72 via-polriBlack/10 to-transparent" />
      <Container className="relative flex min-h-[420px] items-center py-14 sm:min-h-[520px] sm:py-20 lg:min-h-[560px]">
        <div className="max-w-3xl">
          <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">{eyebrow}</p>
          <h1 className="text-3xl font-black leading-tight sm:text-5xl lg:text-6xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">{description}</p>
          {actions.length > 0 ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {actions.map((action) => (
                <ButtonLink key={action.href} href={action.href} variant={action.variant}>
                  {action.label}
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
