"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarDays,
  Heart,
  UserRound,
  Package,
  Users,
  ClipboardList,
  Home,
  Settings,
  ChevronRight,
  Menu,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { authClient, type AuthUser } from "@/lib/auth-client";

const customerLinks = [
  { label: "Overview", href: "/dashboard/customer", icon: LayoutDashboard },
  {
    label: "My Rentals",
    href: "/dashboard/customer/rentals",
    icon: CalendarDays,
  },
  { label: "Favorites", href: "/dashboard/customer/favorites", icon: Heart },
];

const ownerLinks = [
  { label: "Overview", href: "/dashboard/owner", icon: LayoutDashboard },
  {
    label: "Add Equipment",
    href: "/dashboard/owner/add-equipment",
    icon: Package,
  },
  {
    label: "My Equipment",
    href: "/dashboard/owner/my-equipment",
    icon: ClipboardList,
  },
  {
    label: "Rental Requests",
    href: "/dashboard/owner/rentals",
    icon: CalendarDays,
  },
];

const adminLinks = [
  { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard },
  { label: "Manage Users", href: "/dashboard/admin/users", icon: Users },
  {
    label: "Manage Equipment",
    href: "/dashboard/admin/equipment",
    icon: Package,
  },
  {
    label: "Manage Rentals",
    href: "/dashboard/admin/rentals",
    icon: CalendarDays,
  },
];

type UserRole = "customer" | "owner" | "admin";

function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();

  const links =
    role === "owner"
      ? ownerLinks
      : role === "admin"
        ? adminLinks
        : customerLinks;

  const profileHref = `/dashboard/${role}/profile`;

  const isActive = (href: string) => pathname === href;

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Workspace Header */}
      <div className="px-5 pb-5 pt-7">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-black">
            <LayoutDashboard size={21} />
          </div>

          <div className="min-w-0">
            <h2 className="text-base font-bold tracking-tight">My Workspace</h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Manage your rental activities
            </p>
          </div>
        </div>
      </div>

      <Separator />

      {/* Workspace Navigation */}
      <div className="px-6 pb-3 pt-6">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Workspace
        </p>
      </div>

      <nav className="flex-1 space-y-2 overflow-y-auto px-4">
        {links.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                active
                  ? "bg-yellow-400 text-black shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <span className="flex items-center gap-3">
                <Icon size={19} />
                {item.label}
              </span>

              {active && <ChevronRight size={17} />}
            </Link>
          );
        })}

        <Separator className="!my-5" />

        {/* Account Navigation */}
        <p className="px-4 pb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
          Account
        </p>

        <Link
          href={profileHref}
          className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
            isActive(profileHref)
              ? "bg-yellow-400 text-black"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <UserRound size={19} />
          My Profile
        </Link>

        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition hover:bg-muted hover:text-foreground"
        >
          <Home size={19} />
          Back to Website
        </Link>
      </nav>

      {/* Support Section */}
      <div className="border-t border-border p-5">
        <div className="rounded-2xl bg-muted/70 p-4">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-black">
            <Settings size={20} />
          </div>

          <p className="text-sm font-bold">Need assistance?</p>

          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Have questions? Our team is here to help.
          </p>

          <Link
            href="/contact"
            className="mt-3 inline-flex items-center gap-1 text-xs font-bold hover:text-yellow-600"
          >
            Contact Support <ChevronRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const userRole = (user as AuthUser | undefined)?.role;

  const role: UserRole =
    userRole === "owner" || userRole === "admin" ? userRole : "customer";

  if (isPending) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-yellow-400 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="w-full bg-background text-foreground">
      {/* Mobile Header */}
      <header className="fixed inset-x-0 top-[76px] z-40 flex h-16 items-center justify-center border-b border-border/70 bg-background/90 px-5 backdrop-blur-xl lg:hidden">
        <div className="flex items-center justify-center gap-5">
          {/* Home */}
          <Link
            href="/"
            aria-label="Go to homepage"
            title="Home"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <Home size={19} />
          </Link>

          {/* All Equipment */}
          <Link
            href="/equipment"
            aria-label="Browse all equipment"
            title="All Equipment"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <Package size={19} />
          </Link>

          {/* Dashboard Menu */}
          <Sheet>
            <SheetTrigger
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border transition-colors hover:bg-muted"
              aria-label="Open dashboard menu"
            >
              <Menu size={19} />
            </SheetTrigger>

            <SheetContent
              side="left"
              className="w-[280px] border-border bg-card p-0"
            >
              <SheetTitle className="sr-only">Dashboard Navigation</SheetTitle>
              <DashboardSidebar role={role} />
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Desktop Dashboard Layout */}
      <div className="hidden lg:grid lg:grid-cols-[270px_minmax(0,1fr)]">
        {/* Sidebar */}
        <aside className="sticky top-0 h-screen w-[270px] border-r border-border bg-card">
          <DashboardSidebar role={role} />
        </aside>

        {/* Main Content */}
        <main className="min-w-0 w-full">
          <div className="w-full px-5 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="w-full max-w-[1290px]">{children}</div>
          </div>
        </main>
      </div>

      {/* Mobile Content */}
      <main className="w-full pt-16 lg:hidden">
        <div className="w-full px-5 py-6 sm:px-8 sm:py-8">{children}</div>
      </main>
    </div>
  );
}
