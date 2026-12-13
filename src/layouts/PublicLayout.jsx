'use client';

import { usePathname } from 'next/navigation';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';

export const PublicLayout = ({ children }) => {
  const pathname = usePathname();

  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-slate-950">
      <Navbar />
      <main className="flex-1">
        <div key={pathname} className="animate-page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
};
