import './globals.css';
import { Providers } from '../components/providers/Providers';

export const metadata = {
  title: 'SkillSwap — Learn together. Grow together.',
  description:
    'SkillSwap — Learn together. Grow together. Community skill exchange and professional mentorship platform.',
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport = {
  themeColor: '#4338CA',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#172033] antialiased dark:bg-slate-950 dark:text-slate-100">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
