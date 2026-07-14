"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    BarChart3,
    Bell,
    AlertCircle,
    Building2,
    CalendarDays,
    CreditCard,
    GraduationCap,
    Heart,
    LayoutDashboard,
    LogOut,
    MessageSquare,
    Package,
    Settings,
    Shield,
    Speaker,
    Trophy,
    Users,
    UserPlus,
} from "lucide-react"
import { apiFetch } from "@/lib/api"

// ─── Brand colours — edit Tailwind classes here to retheme the whole sidebar ──
//     activeBg    : "bg-green-600"
//     activeText  : "text-white"
//     hoverBg     : "hover:bg-green-50   dark:hover:bg-green-950/40"
//     hoverText   : "hover:text-green-700 dark:hover:text-green-400"
//     inactiveText: "text-gray-500       dark:text-gray-400"
//     sectionLabel: "text-gray-400       dark:text-gray-500"
//     sidebarBg   : "bg-white            dark:bg-zinc-900"
//     border      : "border-gray-200     dark:border-zinc-800"
// ─────────────────────────────────────────────────────────────────────────────

interface SidebarProps {
    isCollapsed: boolean
}

const routes = [
    {
        group: "Main",
        items: [
            { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
            { label: "Calendar",  icon: CalendarDays,    href: "/dashboard/calendar" },
        ],
    },
    {
        group: "People",
        items: [
            { label: "Players",   icon: Users,         href: "/dashboard/players" },
            { label: "Coaches",   icon: GraduationCap, href: "/dashboard/coaches" },
            { label: "Parents",   icon: Heart,         href: "/dashboard/parents" },
            { label: "Enquiries", icon: MessageSquare, href: "/dashboard/enquiries" },
        ],
    },
    {
        group: "Operations",
        items: [
            { label: "Teams",       icon: UserPlus,  href: "/dashboard/teams" },
            { label: "Packages",    icon: Package,   href: "/dashboard/packages" },
            { label: "Matches",     icon: Shield,    href: "/dashboard/matches" },
            { label: "Tournaments", icon: Trophy,    href: "/dashboard/tournaments" },
            { label: "Centres",     icon: Building2, href: "/dashboard/centres" },
        ],
    },
    {
        group: "Finance",
        items: [
            { label: "Transactions", icon: CreditCard, href: "/dashboard/transactions" },
            { label: "Analytics",    icon: BarChart3,  href: "/dashboard/analytics" },
        ],
    },
    {
        group: "Communication",
        items: [
            { label: "Bulletins",     icon: Speaker,     href: "/dashboard/bulletins" },
            { label: "Concerns",      icon: AlertCircle, href: "/dashboard/concerns" },
            { label: "Notifications", icon: Bell,        href: "/dashboard/notifications" },
        ],
    },
    {
        group: "System",
        items: [
            { label: "Settings", icon: Settings, href: "/dashboard/settings" },
        ],
    },
]

export function Sidebar({ isCollapsed }: SidebarProps) {
    const pathname = usePathname()
    const router   = useRouter()

    const handleLogout = async () => {
        try { await apiFetch("/auth/logout", { method: "POST" }) } catch {}
        router.push("/auth/login")
    }

    return (
        <div className="flex h-full flex-col bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-800">

            {/* Logo */}
            <div className="flex h-14 items-center justify-center shrink-0 border-b border-gray-200 dark:border-zinc-800 px-3">
                <Link
                    href="/dashboard"
                    className={cn(
                        "flex items-center gap-2 font-bold text-sm text-green-600 dark:text-green-500",
                        isCollapsed ? "justify-center" : "justify-start w-full"
                    )}
                >
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-green-600 text-white text-base shrink-0">
                        ⚽
                    </span>
                    {!isCollapsed && <span>Football Academy</span>}
                </Link>
            </div>

            {/* Nav links */}
            <div className="flex-1 overflow-y-auto py-3">
                <nav className="flex flex-col gap-0.5 px-2">
                    {routes.map((group, gi) => (
                        <div key={gi} className={gi > 0 ? "mt-3" : ""}>

                            {/* Section label */}
                            {!isCollapsed && (
                                <p className="mb-1 px-2 text-[10px] font-semibold uppercase tracking-widest text-gray-400 dark:text-gray-500">
                                    {group.group}
                                </p>
                            )}

                            {/* Collapsed divider between groups */}
                            {isCollapsed && gi > 0 && (
                                <div className="my-2 mx-1 border-t border-gray-200 dark:border-zinc-800" />
                            )}

                            {group.items.map((route) => {
                                const active = pathname === route.href
                                return (
                                    <Link
                                        key={route.href}
                                        href={route.href}
                                        className={cn(
                                            "flex h-8 items-center gap-2.5 rounded-lg px-2 text-xs font-medium transition-colors",
                                            isCollapsed && "justify-center",
                                            active
                                                ? "bg-green-600 text-white"
                                                : "text-gray-500 dark:text-gray-400 hover:bg-green-50 dark:hover:bg-green-950/40 hover:text-green-700 dark:hover:text-green-400"
                                        )}
                                    >
                                        <route.icon className="h-3.5 w-3.5 shrink-0" />
                                        {!isCollapsed && route.label}
                                    </Link>
                                )
                            })}
                        </div>
                    ))}
                </nav>
            </div>

            {/* Logout */}
            <div className="shrink-0 p-2 border-t border-gray-200 dark:border-zinc-800">
                <button
                    onClick={handleLogout}
                    className={cn(
                        "flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-xs font-medium transition-colors",
                        "text-gray-400 dark:text-gray-500 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600 dark:hover:text-red-400",
                        isCollapsed && "justify-center"
                    )}
                >
                    <LogOut className="h-3.5 w-3.5 shrink-0" />
                    {!isCollapsed && "Logout"}
                </button>
            </div>
        </div>
    )
}
