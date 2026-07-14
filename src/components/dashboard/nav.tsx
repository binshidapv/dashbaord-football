"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, ChevronDown, Menu, Search, PanelLeft, Sun, Moon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Shortcuts } from "@/components/dashboard/shortcuts"
import { UserNav } from "@/components/dashboard/user-nav"
import { useAuth } from "@/context/auth-context"
import { useState, useEffect } from "react"
import { useTheme } from "next-themes"
import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"

interface DashboardNavProps {
    isCollapsed: boolean
    onCollapsedChange: (collapsed: boolean) => void
}

const notifications = [
    { title: "New Training Session",  description: "New training schedule added for U15 team",        time: "5 minutes ago", unread: true  },
    { title: "Performance Report",    description: "John Smith's performance report has been updated", time: "1 hour ago",    unread: true  },
    { title: "Tournament Reminder",   description: "U17 tournament starts tomorrow",                   time: "3 hours ago",   unread: false },
    { title: "New Message",           description: "You have a new message about the parent meeting",  time: "5 hours ago",   unread: false },
]

export function DashboardNav({ isCollapsed, onCollapsedChange }: DashboardNavProps) {
    const [shortcutsOpen, setShortcutsOpen] = useState(false)
    const [mounted, setMounted]             = useState(false)
    const { theme, setTheme }               = useTheme()
    const { user }                          = useAuth()

    useEffect(() => { setMounted(true) }, [])

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setShortcutsOpen((o) => !o)
            }
        }
        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    const orgName    = user?.name ? `${user.name.split(" ")[0]}'s Academy` : "Football Academy"
    const orgInitial = orgName[0]?.toUpperCase() ?? "F"

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800">
            <div className="flex h-14 items-center gap-3 px-4">

                {/* ── Left: collapse toggle ── */}
                <div className="flex items-center gap-1 shrink-0">
                    <Button variant="ghost" size="icon" className="lg:hidden h-8 w-8">
                        <Menu className="h-4 w-4" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="hidden lg:flex h-8 w-8"
                        onClick={() => onCollapsedChange(!isCollapsed)}
                    >
                        <PanelLeft className={cn("h-4 w-4 transition-transform", isCollapsed && "rotate-180")} />
                    </Button>
                </div>

                {/* ── Center: search ── */}
                <div className="flex-1 flex justify-center">
                    <div className="relative w-full max-w-[420px]">
                        <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
                        <Input
                            placeholder="Search for Players, Coaches, Teams…"
                            className="h-9 pl-9 pr-14 bg-gray-50 dark:bg-zinc-800 border-gray-200 dark:border-zinc-700 text-sm rounded-full"
                            onClick={() => setShortcutsOpen(true)}
                        />
                        <kbd className="pointer-events-none absolute right-3 top-2 hidden h-5 select-none items-center gap-1 rounded border bg-white dark:bg-zinc-700 border-gray-200 dark:border-zinc-600 px-1.5 font-mono text-[10px] font-medium sm:flex text-gray-500 dark:text-gray-400">
                            <span className="text-xs">⌘</span>K
                        </kbd>
                    </div>
                </div>

                {/* ── Right: theme + bell + org selector ── */}
                <div className="flex items-center gap-1 shrink-0">

                    {/* Theme toggle */}
                    {mounted && (
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8 text-gray-500 dark:text-gray-400"
                            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                        >
                            <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
                            <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
                        </Button>
                    )}

                    {/* Bell */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="relative h-8 w-8 text-gray-500 dark:text-gray-400">
                                <Bell className="h-4 w-4" />
                                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-green-500" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[360px]">
                            <DropdownMenuLabel className="font-normal">
                                <p className="text-sm font-semibold">Notifications</p>
                                <p className="text-xs text-muted-foreground">Your recent notifications</p>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <ScrollArea className="h-[280px]">
                                {notifications.map((n, i) => (
                                    <DropdownMenuItem key={i} className="cursor-pointer flex-col items-start gap-0.5 py-3">
                                        <div className="flex items-center gap-2 w-full">
                                            <p className="text-sm font-medium flex-1">{n.title}</p>
                                            {n.unread && <span className="h-1.5 w-1.5 rounded-full bg-green-500 shrink-0" />}
                                        </div>
                                        <p className="text-xs text-muted-foreground">{n.description}</p>
                                        <p className="text-[10px] text-muted-foreground">{n.time}</p>
                                    </DropdownMenuItem>
                                ))}
                            </ScrollArea>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem asChild className="justify-center cursor-pointer">
                                <Link href="/dashboard/notifications">View all notifications</Link>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* Org selector — Sportztr style */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <button className="hidden md:flex items-center gap-2.5 rounded-lg border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-1.5 hover:bg-gray-50 dark:hover:bg-zinc-700 transition-colors">
                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-green-600 text-white text-xs font-bold shrink-0">
                                    {orgInitial}
                                </div>
                                <div className="text-left hidden lg:block">
                                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-100 leading-none">{orgName}</p>
                                    <p className="text-[10px] text-gray-500 dark:text-gray-400 leading-none mt-0.5">All Centre</p>
                                </div>
                                <ChevronDown className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                            </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-[240px]">
                            <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">
                                Switch Organisation
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2.5 cursor-pointer">
                                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-green-600 text-white text-xs font-bold shrink-0">
                                    {orgInitial}
                                </div>
                                <div>
                                    <p className="text-xs font-semibold">{orgName}</p>
                                    <p className="text-[10px] text-muted-foreground">All Centre</p>
                                </div>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="gap-2 text-xs text-muted-foreground cursor-pointer justify-center">
                                + Add Organisation
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>

                    {/* User avatar */}
                    <UserNav />
                </div>
            </div>

            <Shortcuts open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
        </header>
    )
}
