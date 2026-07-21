"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import {
  BookOpen,
  GraduationCap,
  Menu,
  X,
  LayoutDashboard,
  FileQuestion,
  Video,
  Newspaper,
  CalendarCheck,
  LogOut,
  User,
  Crown,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/practice", label: "Practice", icon: FileQuestion },
  { href: "/courses", label: "Courses", icon: Video },
  { href: "/current-affairs", label: "Current Affairs", icon: Newspaper },
  { href: "/study-planner", label: "Study Planner", icon: CalendarCheck },
];

export function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold text-gray-900">
            Prelims<span className="text-blue-600">Pro</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        {session && (
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors"
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            ))}
            {session.user.role === "ADMIN" && (
              <Link
                href="/admin"
                className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-amber-600 rounded-lg hover:bg-amber-50 hover:text-amber-700 transition-colors"
              >
                <Shield className="h-4 w-4" />
                Admin
              </Link>
            )}
          </nav>
        )}

        {/* Auth Section */}
        <div className="flex items-center gap-3">
          {session ? (
            <div className="flex items-center gap-3">
              {session.user.isPremium && (
                <span className="hidden sm:flex items-center gap-1 text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                  <Crown className="h-3 w-3" />
                  Premium
                </span>
              )}
              <Link href="/profile">
                <Avatar
                  src={session.user.image || undefined}
                  alt={session.user.name || "User"}
                  fallback={session.user.name?.charAt(0) || "U"}
                  className="h-8 w-8 cursor-pointer ring-2 ring-gray-200 hover:ring-blue-400 transition-all"
                />
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut()}
                className="hidden sm:flex text-gray-500"
              >
                <LogOut className="h-4 w-4 mr-1" />
                Sign Out
              </Button>
              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/login">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Sign Up Free</Button>
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Nav */}
      {session && mobileOpen && (
        <nav className="md:hidden border-t border-gray-200 bg-white px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition-colors"
            >
              <link.icon className="h-4 w-4" />
              {link.label}
            </Link>
          ))}
          {session.user.role === "ADMIN" && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-amber-600 rounded-lg hover:bg-amber-50 transition-colors"
            >
              <Shield className="h-4 w-4" />
              Admin Panel
            </Link>
          )}
          <button
            onClick={() => signOut()}
            className="flex w-full items-center gap-3 px-3 py-2.5 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </nav>
      )}
    </header>
  );
}
