import Link from 'next/link';
import { BrainCircuit } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold font-headline text-primary transition-opacity hover:opacity-80',
        className
      )}
    >
      <BrainCircuit className="h-6 w-6" />
      <span>EduRank+</span>
    </Link>
  );
}
