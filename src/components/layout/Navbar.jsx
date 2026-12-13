'use client';

import { useState } from 'react';
import Link from 'next/link';
import { NavLink } from '../common/NavLink';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  Award,
  Bell,
  Handshake,
  HelpCircle,
  Home,
  Info,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  ShieldCheck,
  Sun,
  Trophy,
  User,
  Wallet,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { engagementService } from '../../services/skillSwapService';
import { Avatar } from '../common/Avatar';
import { Button } from '../common/Button';
import { SkillSwapLogo } from '../brand/SkillSwapLogo';

export const Navbar = () => {
  const { user, wallet, isAuthenticated, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const { data: notifData } = useQuery({
    queryKey: ['notifications'],
    queryFn: engagementService.getNotifications,
    enabled: isAuthenticated,
    staleTime: 30000,
  });

  const unreadCount = notifData?.unreadCount || 0;

  const handleLogout = async () => {
    await logout();
    setMobileOpen(false);
    router.push('/');
  };

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap rounded-lg px-2.5 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? 'bg-[#EEF2FF] text-[#4338CA] dark:bg-indigo-950/70 dark:text-indigo-300'
        : 'text-[#64748B] hover:bg-[#F8F9FC] hover:text-[#172033] dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
    }`;

  const logoTo = isAuthenticated ? (isAdmin ? '/admin' : '/dashboard') : '/';

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E7EB] bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href={logoTo} className="shrink-0 focus-visible:outline-none">
          <SkillSwapLogo size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1.5 md:flex">
          {!isAuthenticated && (
            <NavLink href="/" end className={navLinkClass}>
              Home
            </NavLink>
          )}
          <NavLink href="/mentors" className={navLinkClass}>
            Explore Mentors
          </NavLink>
          <NavLink href="/skills" className={navLinkClass}>
            Explore Skills
          </NavLink>
          <NavLink href="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink href="/faqs" className={navLinkClass}>
            FAQs
          </NavLink>
          {isAuthenticated && !isAdmin && (
            <>
              <NavLink href="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
              <NavLink href="/mentorships" className={navLinkClass}>
                Mentorships
              </NavLink>
              <NavLink href="/rewards" className={navLinkClass}>
                Rewards
              </NavLink>
              <NavLink href="/leaderboard" className={navLinkClass}>
                Leaderboard
              </NavLink>
            </>
          )}
          {isAdmin && (
            <NavLink href="/admin" className={navLinkClass}>
              Admin Console
            </NavLink>
          )}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-xl p-2 text-[#64748B] transition-colors hover:bg-[#F8F9FC] hover:text-[#172033] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>

          {isAuthenticated ? (
            <>
              {!isAdmin && (
                <Link
                  href="/wallet"
                  className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] px-3 py-1.5 text-xs font-semibold text-[#4338CA] tabular-nums transition-colors hover:bg-[#E0E7FF] dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  <Wallet className="h-3.5 w-3.5" />
                  <span>{wallet?.balance ?? 0} cr</span>
                </Link>
              )}
              <Link
                href="/notifications"
                className="relative rounded-xl p-2 text-[#64748B] transition-colors hover:bg-[#F8F9FC] hover:text-[#172033] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                aria-label="Notifications"
              >
                <Bell className="h-4.5 w-4.5" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4338CA] px-1 text-[10px] font-bold text-white tabular-nums">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Link>
              <Link
                href="/my-profile"
                className="flex items-center gap-2 rounded-xl border border-[#E5E7EB] px-2.5 py-1.5 transition-colors hover:bg-[#F8F9FC] dark:border-slate-800 dark:hover:bg-slate-900"
              >
                <Avatar src={user?.profileImage} name={user?.fullName} size="xs" />
                <span className="max-w-[120px] truncate text-sm font-medium text-[#172033] dark:text-slate-200">
                  {user?.fullName?.split(' ')[0]}
                </span>
              </Link>
              <Button variant="ghost" size="sm" onClick={handleLogout} aria-label="Log out">
                <LogOut className="h-4 w-4" />
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log in
                </Button>
              </Link>
              <Link href="/signup">
                <Button size="sm">Get Started</Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F8F9FC] dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="rounded-lg p-2 text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#E5E7EB] bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950 md:hidden">
          <div className="flex flex-col gap-1.5">
            {!isAuthenticated && (
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
              >
                <Home className="h-4 w-4 text-[#64748B]" />
                Home
              </Link>
            )}
            <Link
              href="/mentors"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
            >
              Explore Mentors
            </Link>
            <Link
              href="/skills"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
            >
              Explore Skills
            </Link>
            <Link
              href="/about"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
            >
              <Info className="h-4 w-4 text-[#64748B]" />
              About
            </Link>
            <Link
              href="/faqs"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
            >
              <HelpCircle className="h-4 w-4 text-[#64748B]" />
              FAQs
            </Link>
            {isAuthenticated ? (
              <>
                {!isAdmin && (
                  <>
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <LayoutDashboard className="h-4 w-4 text-[#64748B]" />
                      Dashboard
                    </Link>
                    <Link
                      href="/mentorships"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <Handshake className="h-4 w-4 text-[#64748B]" />
                      Mentorships
                    </Link>
                    <Link
                      href="/wallet"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <span className="flex items-center gap-2">
                        <Wallet className="h-4 w-4 text-[#64748B]" />
                        My Wallet
                      </span>
                      <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-xs font-semibold text-[#4338CA] tabular-nums dark:bg-indigo-950/60 dark:text-indigo-300">
                        {wallet?.balance ?? 0} cr
                      </span>
                    </Link>
                    <Link
                      href="/rewards"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <Award className="h-4 w-4 text-[#64748B]" />
                      Rewards & Badges
                    </Link>
                    <Link
                      href="/leaderboard"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                    >
                      <Trophy className="h-4 w-4 text-[#64748B]" />
                      Leaderboard
                    </Link>
                  </>
                )}
                <Link
                  href="/notifications"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  <span className="flex items-center gap-2">
                    <Bell className="h-4 w-4 text-[#64748B]" />
                    Notifications
                  </span>
                  {unreadCount > 0 && (
                    <span className="rounded-full bg-[#4338CA] px-2 py-0.5 text-xs text-white tabular-nums">
                      {unreadCount}
                    </span>
                  )}
                </Link>
                <Link
                  href="/my-profile"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#172033] hover:bg-[#F8F9FC] dark:text-slate-200 dark:hover:bg-slate-900"
                >
                  <User className="h-4 w-4 text-[#64748B]" />
                  {isAdmin ? 'Admin Profile' : 'My Profile'}
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-[#4338CA] hover:bg-[#EEF2FF] dark:text-indigo-400 dark:hover:bg-indigo-950/50"
                  >
                    <ShieldCheck className="h-4 w-4" />
                    Admin Dashboard
                  </Link>
                )}
                <Button variant="outline" onClick={handleLogout} className="mt-2 w-full">
                  <LogOut className="h-4 w-4" />
                  Log out
                </Button>
              </>
            ) : (
              <div className="mt-2 flex gap-2">
                <Link href="/login" onClick={() => setMobileOpen(false)} className="flex-1">
                  <Button variant="outline" className="w-full">
                    Log in
                  </Button>
                </Link>
                <Link href="/signup" onClick={() => setMobileOpen(false)} className="flex-1">
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
