import { Container } from './container';

export function PageHeader({ title, description }: { title: string; description?: string }) {
  return (
    <section className="relative overflow-hidden bg-polriBrown py-14 text-white sm:py-20">
      <div className="absolute inset-0 opacity-20 [background:radial-gradient(circle_at_top_left,#C9A227,transparent_34%),radial-gradient(circle_at_bottom_right,#6E1E2D,transparent_30%)]" />
      <Container className="relative">
        <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.22em] text-polriGold">Klinik Pratama Sespim Polri</p>
        <h1 className="max-w-4xl text-3xl font-black tracking-tight sm:text-5xl">{title}</h1>
        {description ? <p className="mt-5 max-w-3xl text-base leading-8 text-white/80 sm:text-lg">{description}</p> : null}
      </Container>
    </section>
  );
}
