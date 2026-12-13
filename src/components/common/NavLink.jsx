'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const NavLink = ({ href, to, end = false, className, children, ...props }) => {
  const pathname = usePathname() || '/';
  const target = href ?? to ?? '/';
  const targetPath = typeof target === 'string' ? target.split('?')[0] : '/';
  const isActive = end
    ? pathname === targetPath
    : pathname === targetPath || pathname.startsWith(`${targetPath}/`);

  const resolvedClassName =
    typeof className === 'function' ? className({ isActive }) : className;

  return (
    <Link href={target} className={resolvedClassName} {...props}>
      {children}
    </Link>
  );
};
