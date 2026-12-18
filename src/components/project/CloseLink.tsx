'use client';

import Link from 'next/link';
import { Close } from '@/components/icons';
import { cameFromHome } from '@/lib/return-home';
import { useLeave } from './keys';

/** Close: a plain link to the project's place on the home page, or Back when the visitor came from there. */
export function CloseLink({ home, label }: { home: string; label: string }) {
  const leave = useLeave(home);
  return (
    <Link
      className="icon v-close"
      href={home}
      aria-label={label}
      prefetch={false}
      onClick={(e) => {
        if (!cameFromHome()) return;
        e.preventDefault();
        leave();
      }}
    >
      <Close size={20} />
    </Link>
  );
}
