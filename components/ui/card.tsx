import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('rounded-3xl border border-polriGold/20 bg-white p-6 shadow-soft', className)}>{children}</div>;
}

export function LinkedCard({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn('focus-ring block rounded-3xl border border-polriGold/20 bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-polriGold hover:shadow-gold', className)}>
      {children}
    </Link>
  );
}
