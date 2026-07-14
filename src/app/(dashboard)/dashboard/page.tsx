"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
    ChevronLeft, ChevronRight, GraduationCap, Plus,
    RefreshCw, UserPlus, Users, CheckCircle2, CreditCard,
    Repeat2, ExternalLink,
} from "lucide-react"
import { PieChart, Pie, Cell } from "recharts"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"
import {
    format, addMonths, subMonths, startOfMonth, endOfMonth,
    eachDayOfInterval, startOfWeek, endOfWeek,
    isSameDay, isSameMonth,
} from "date-fns"

// ─── Types ───────────────────────────────────────────────────────────────────

interface MemberAttrs {
    role?: { name?: string }
    status?: string
    createdAt?: string
    name?: string
}

interface Coach {
    id: string
    name: string
    role: string
    status: "active" | "inactive"
}

// ─── Attendance donut ─────────────────────────────────────────────────────────

function AttendanceDonut({ present, total }: { present: number; total: number }) {
    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])

    const absent = Math.max(0, total - present)
    const data   = total > 0
        ? [{ value: present }, { value: absent }]
        : [{ value: 1 }]

    if (!mounted) {
        return <div className="w-[76px] h-[76px] rounded-full border-[10px] border-gray-200 shrink-0" />
    }

    return (
        <div className="relative w-[76px] h-[76px] shrink-0">
            <PieChart width={76} height={76}>
                <Pie
                    data={data}
                    cx={33} cy={33}
                    innerRadius={24} outerRadius={35}
                    dataKey="value"
                    startAngle={90} endAngle={-270}
                    strokeWidth={0}
                >
                    {total > 0 ? (
                        <>
                            <Cell fill="#16a34a" />
                            <Cell fill="#e5e7eb" />
                        </>
                    ) : (
                        <Cell fill="#e5e7eb" />
                    )}
                </Pie>
            </PieChart>
        </div>
    )
}

// ─── Mini calendar ────────────────────────────────────────────────────────────

function MiniCalendar() {
    const router                    = useRouter()
    const [calMonth, setCalMonth]   = useState(new Date())
    const [selected, setSelected]   = useState(new Date())
    const today = new Date()

    const days = eachDayOfInterval({
        start: startOfWeek(startOfMonth(calMonth)),
        end:   endOfWeek(endOfMonth(calMonth)),
    })

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-zinc-800">
                <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">Calendar</span>
                <button
                    onClick={() => router.push("/dashboard/calendar")}
                    className="text-xs text-green-600 hover:text-green-700 font-medium"
                >
                    View All &rsaquo;
                </button>
            </div>

            <div className="grid grid-cols-[1fr_200px]">
                {/* Calendar grid */}
                <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                        <button onClick={() => setCalMonth(subMonths(calMonth, 1))}
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-700">
                            <ChevronLeft className="h-4 w-4 text-gray-500" />
                        </button>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                            {format(calMonth, "MMMM yyyy")}
                        </span>
                        <button onClick={() => setCalMonth(addMonths(calMonth, 1))}
                            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-zinc-700">
                            <ChevronRight className="h-4 w-4 text-gray-500" />
                        </button>
                    </div>

                    <div className="grid grid-cols-7 text-center border border-gray-100 dark:border-zinc-800 rounded-lg overflow-hidden">
                        {["SUN","MON","TUE","WED","THU","FRI","SAT"].map((d) => (
                            <div key={d} className="text-[10px] font-semibold text-gray-400 py-2 border-b border-gray-100 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-800/50">
                                {d}
                            </div>
                        ))}
                        {days.map((day, i) => {
                            const isToday     = isSameDay(day, today)
                            const isSelected  = isSameDay(day, selected)
                            const inMonth     = isSameMonth(day, calMonth)
                            const col = i % 7
                            return (
                                <button
                                    key={day.toISOString()}
                                    onClick={() => setSelected(day)}
                                    className={[
                                        "py-2 text-xs flex items-center justify-center transition-colors",
                                        col < 6 ? "border-r border-gray-100 dark:border-zinc-800" : "",
                                        i < days.length - 7 ? "border-b border-gray-100 dark:border-zinc-800" : "",
                                        isSelected
                                            ? "bg-green-600 text-white font-bold"
                                            : isToday
                                            ? "bg-green-50 dark:bg-green-950/30 text-green-700 dark:text-green-400 font-semibold"
                                            : inMonth
                                            ? "text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-zinc-800"
                                            : "text-gray-300 dark:text-gray-600",
                                    ].join(" ")}
                                >
                                    {format(day, "d")}
                                </button>
                            )
                        })}
                    </div>

                    <button className="mt-3 flex items-center gap-1 text-xs text-green-600 hover:text-green-700 font-medium">
                        <ExternalLink className="h-3 w-3" />
                        Expand Calendar
                    </button>
                </div>

                {/* Session detail panel */}
                <div className="border-l border-gray-100 dark:border-zinc-800 p-4">
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-xs font-semibold text-gray-700 dark:text-gray-200">
                            {format(selected, "EEE, d MMM yyyy")}
                        </p>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                        <button className="text-[10px] text-gray-400 hover:text-gray-600 flex items-center gap-1">
                            <ChevronLeft className="h-3 w-3" /> Prev
                        </button>
                        <button className="text-[10px] text-gray-400 hover:text-gray-600 flex items-center gap-1">
                            Next <ChevronRight className="h-3 w-3" />
                        </button>
                    </div>
                    <p className="text-xs text-gray-400 dark:text-gray-500 text-center mt-8">
                        No sessions found for the selected date.
                    </p>
                </div>
            </div>
        </div>
    )
}

// ─── Overview row item ────────────────────────────────────────────────────────

function OverviewItem({ icon: Icon, iconBg, label, sub, value }: {
    icon: React.ElementType
    iconBg: string
    label: string
    sub: string
    value: string | number
}) {
    return (
        <div className="flex items-center gap-3 py-3.5 border-b border-gray-100 dark:border-zinc-800 last:border-0">
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${iconBg}`}>
                <Icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 dark:text-gray-100 leading-tight">{label}</p>
                <p className="text-[11px] text-gray-400 dark:text-gray-500 mt-0.5 leading-tight">{sub}</p>
            </div>
            <span className="text-sm font-bold text-gray-600 dark:text-gray-300 shrink-0 tabular-nums">{value}</span>
        </div>
    )
}

// ─── Fee Collected donut ──────────────────────────────────────────────────────

function FeeDonut({ data, label }: { data: { value: number; color: string }[]; label: string }) {
    const [mounted, setMounted] = useState(false)
    useEffect(() => { setMounted(true) }, [])
    if (!mounted) return <div className="w-[80px] h-[80px] rounded-full border-[10px] border-gray-200" />
    return (
        <div className="flex flex-col items-center gap-1">
            <PieChart width={80} height={80}>
                <Pie data={data} cx={35} cy={35} innerRadius={26} outerRadius={37} dataKey="value" strokeWidth={0}>
                    {data.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
            </PieChart>
            <span className="text-[10px] text-gray-400">{label}</span>
        </div>
    )
}

// ─── Right panel ──────────────────────────────────────────────────────────────

function RightPanel({ coaches }: { coaches: Coach[] }) {
    const [activeCoachTab, setActiveCoachTab] = useState<"Present" | "On Leave" | "Leave Requests">("Present")
    const present  = coaches.filter((c) => c.status === "active").length
    const onLeave  = coaches.filter((c) => c.status === "inactive").length

    const mockFeeDue = [
        { name: "SHIRON SHINU RAPHEL",  code: "FS273", amount: "AED 150" },
        { name: "JEREMIAH DEADAS N K",  code: "FS308", amount: "AED 300" },
        { name: "MUHAMMED AZIM KAREEM", code: "FS392", amount: "AED 350" },
        { name: "ARYAN DEADAS N K",     code: "FS309", amount: "AED 250" },
        { name: "Arnav Sachin Gaikwad", code: "FS054", amount: "AED 350" },
    ]

    const tabs = [
        { label: "Present",        value: present },
        { label: "On Leave",       value: onLeave },
        { label: "Leave Requests", value: 0       },
    ] as const

    const card = "bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-4"

    return (
        <ScrollArea className="h-full">
            <div className="p-3 space-y-3">

                {/* ── One-on-One Requests ── */}
                <div className={card}>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-4">
                        One-on-One Requests
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-2">
                        There are no One-on-One requests at the moment.
                    </p>
                </div>

                {/* ── Coaches ── */}
                <div className={card}>
                    <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                            Coaches{" "}
                            <span className="text-gray-400 font-normal">{coaches.length}</span>
                        </p>
                        <button className="text-xs text-green-600 hover:text-green-700 font-medium">
                            View All &rsaquo;
                        </button>
                    </div>

                    {/* Stat tab boxes */}
                    <div className="grid grid-cols-3 gap-2 mb-4">
                        {tabs.map((t) => (
                            <button
                                key={t.label}
                                onClick={() => setActiveCoachTab(t.label)}
                                className={[
                                    "rounded-lg border p-2.5 text-center transition-colors outline-none",
                                    activeCoachTab === t.label
                                        ? "border-gray-800 dark:border-gray-300"
                                        : "border-gray-200 dark:border-zinc-700 hover:border-gray-300",
                                ].join(" ")}
                            >
                                <p className="text-base font-bold text-gray-800 dark:text-gray-100 leading-none">
                                    {t.value}
                                </p>
                                <p className="text-[10px] text-gray-400 dark:text-gray-500 leading-tight mt-1">
                                    {t.label}
                                </p>
                            </button>
                        ))}
                    </div>

                    {/* Coach list */}
                    {coaches.length === 0 ? (
                        <p className="text-xs text-gray-400 text-center py-3">No coaches found</p>
                    ) : (
                        <div className="space-y-0.5">
                            {coaches.slice(0, 6).map((coach) => (
                                <div key={coach.id} className="flex items-center gap-2.5 py-2 rounded-lg px-1 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                                    <Avatar className="h-8 w-8 shrink-0">
                                        <AvatarFallback className="text-xs bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 font-semibold">
                                            {coach.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <p className="text-xs font-medium text-gray-700 dark:text-gray-200 flex-1 truncate">
                                        {coach.name}
                                    </p>
                                    <span className="text-[11px] text-gray-400 shrink-0">{coach.role}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* ── Fee Due ── */}
                <div className={card}>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950/40 shrink-0">
                            <CreditCard className="h-3.5 w-3.5 text-red-500" />
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-none">Fee Due</p>
                            <p className="text-[10px] text-gray-400 leading-none mt-0.5">AED</p>
                        </div>
                    </div>

                    <div className="mt-3 mb-1">
                        <p className="text-2xl font-bold text-red-500 leading-none">27,077</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">This Month</p>
                    </div>
                    <div className="mb-4">
                        <p className="text-xl font-bold text-red-500 leading-none">65,456</p>
                        <p className="text-[11px] text-gray-400 mt-0.5">Overall</p>
                    </div>

                    <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-medium text-gray-600 dark:text-gray-300">Fee Due</p>
                        <button className="text-xs text-green-600 hover:text-green-700 font-medium">
                            View All &rsaquo;
                        </button>
                    </div>

                    <div className="space-y-3">
                        {mockFeeDue.map((f) => (
                            <div key={f.code} className="flex items-start justify-between">
                                <div className="min-w-0 mr-2">
                                    <p className="text-[11px] font-semibold text-gray-700 dark:text-gray-200 truncate">{f.name}</p>
                                    <p className="text-[11px] font-bold text-red-500 mt-0.5">{f.amount}</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <p className="text-[10px] text-gray-400">{f.code}</p>
                                    <button className="text-[10px] text-green-600 hover:text-green-700 font-medium mt-0.5">
                                        Mark As Paid
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* ── Assessments ── */}
                <div className={card}>
                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 mb-4">
                        Assessments
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-2">
                        No assessment records available yet.
                    </p>
                </div>

            </div>
        </ScrollArea>
    )
}

// ─── Fee Collected section ────────────────────────────────────────────────────

const feeTabs = ["All", "Coaching", "Registration", "Others"] as const
type FeeTab = typeof feeTabs[number]

const mockTransactions = [
    { name: "Aman Smithesh",  method: "Cash",          detail: "Coaching Package Fee | 01 Jun 2026 – 30 Jun 2026",       amount: "AED 250", date: "Paid on 28-06-2026" },
    { name: "Shuaib Sulthan", method: "Cash",          detail: "Coaching Package Fee | 01 Jun 2026 – 30 Jun 2026",       amount: "AED 150", date: "Paid on 28-06-2026" },
    { name: "AFFAN MAJID ALI",method: "Cash",          detail: "Coaching Package Fee | 28 Jun 2026 – 30 Jun 2026",       amount: "AED 200", date: "Paid on 27-06-2026" },
    { name: "SYED HUZAIFA",   method: "Card",          detail: "Coaching Package Fee | 28 Jun 2026 – 30 Jun 2026",       amount: "AED 200", date: "Paid on 27-06-2026" },
    { name: "JEZWIN JABEEL",  method: "Bank Transfer", detail: "Multiple Fees | Coaching Package Fee, Optional Package Fee", amount: "AED 350", date: "Paid on 27-06-2026" },
]

const methodStyle: Record<string, string> = {
    Cash:            "text-green-700 dark:text-green-400",
    Card:            "text-blue-600 dark:text-blue-400",
    "Bank Transfer": "text-purple-600 dark:text-purple-400",
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function DashboardPage() {
    const router = useRouter()
    const { organizationId } = useAuth()

    const [activeTab, setActiveTab]       = useState<FeeTab>("All")
    const [dashMonth, setDashMonth]       = useState(new Date())
    const [coaches, setCoaches]           = useState<Coach[]>([])
    const [kpi, setKpi]                   = useState({
        totalPlayers: 0, activePlayers: 0, newThisMonth: 0,
        renewalsDue: 0,  renewalsComp: 0,  totalRegistered: 0,
    })

    // Mock attendance — baboon has no aggregate attendance endpoint yet
    const att = {
        today:     { present: 0,  total: 20  },
        yesterday: { present: 81, total: 100 },
    }

    useEffect(() => {
        if (!organizationId) return
        apiFetch(`/organization/${organizationId}/members`).then((data) => {
            const members: { id: string; attributes: MemberAttrs }[] = Array.isArray(data?.data) ? data.data : []
            const players    = members.filter((m) => m.attributes?.role?.name === "PLAYER")
            const coachList  = members.filter((m) => m.attributes?.role?.name === "COACH")
            const now        = new Date()
            const newThisMonth = players.filter((m) => {
                try {
                    const d = new Date(m.attributes?.createdAt || "")
                    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
                } catch { return false }
            }).length

            setCoaches(coachList.map((m) => ({
                id:     m.id,
                name:   m.attributes?.name || "Unknown",
                role:   "Coach",
                status: m.attributes?.status === "active" ? "active" : "inactive",
            })))
            setKpi({
                totalPlayers:    players.length,
                activePlayers:   players.filter((m) => m.attributes?.status === "active").length,
                newThisMonth,
                renewalsDue:     0,
                renewalsComp:    0,
                totalRegistered: players.length,
            })
        }).catch(() => {})
    }, [organizationId])

    const overviewLeft = [
        { icon: RefreshCw,    iconBg: "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400",     label: "Upcoming Renewal",          sub: "Packages expiring in the next 10 days",              value: 0                    },
        { icon: CreditCard,   iconBg: "bg-orange-50 text-orange-500 dark:bg-orange-950/40 dark:text-orange-400", label: "Renewals Due",             sub: "Pending fee payments",                           value: kpi.renewalsDue      },
        { icon: CheckCircle2, iconBg: "bg-green-50 text-green-600 dark:bg-green-950/40 dark:text-green-400", label: "Renewals Completed",         sub: "Paid & renewed",                                    value: kpi.renewalsComp     },
        { icon: Users,        iconBg: "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400", label: "Total Registered Players", sub: "Enable, Disable & Paused since enrollment",       value: kpi.totalRegistered  },
    ]
    const overviewRight = [
        { icon: UserPlus,     iconBg: "bg-teal-50 text-teal-600 dark:bg-teal-950/40 dark:text-teal-400",       label: "New Admissions",   sub: "Players enrolled this month",                              value: kpi.newThisMonth     },
        { icon: Users,        iconBg: "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400", label: "Active Profiles", sub: "All enrolled players (not paused or discontinued)",        value: kpi.activePlayers    },
        { icon: GraduationCap,iconBg: "bg-pink-50 text-pink-600 dark:bg-pink-950/40 dark:text-pink-400",       label: "Active Players",   sub: "Attended class or paid fees this month",                   value: kpi.activePlayers    },
    ]

    const paymentModeData = [
        { value: 45, color: "#16a34a" },
        { value: 35, color: "#3b82f6" },
        { value: 20, color: "#93c5fd" },
    ]
    const feeBreakData = [
        { value: 60, color: "#ef4444" },
        { value: 40, color: "#3b82f6" },
    ]

    return (
        <div className="-m-6 flex bg-gray-50 dark:bg-zinc-950" style={{ height: "calc(100vh - 56px)" }}>

            {/* ── Main scrollable content ── */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-5 space-y-4">

                    {/* ── Attendance strip ── */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 px-8 py-5">
                        <div className="flex items-center justify-around">

                            {/* Today */}
                            <div className="flex items-center gap-5">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 leading-none">{att.today.present}</p>
                                    <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1 justify-center">
                                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 inline-block" />
                                        Total Present
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-1.5">
                                    <AttendanceDonut present={att.today.present} total={att.today.total} />
                                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Today</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 leading-none">
                                        {att.today.total - att.today.present}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1 justify-center">
                                        <span className="h-1.5 w-1.5 rounded-full bg-red-400 inline-block" />
                                        Total Absent
                                    </p>
                                </div>
                            </div>

                            <div className="h-14 w-px bg-gray-200 dark:bg-zinc-700" />

                            {/* Yesterday */}
                            <div className="flex items-center gap-5">
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 leading-none">{att.yesterday.present}</p>
                                    <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1 justify-center">
                                        <span className="h-1.5 w-1.5 rounded-full bg-green-500 inline-block" />
                                        Total Present
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-1.5">
                                    <AttendanceDonut present={att.yesterday.present} total={att.yesterday.total} />
                                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">Yesterday</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-3xl font-bold text-gray-800 dark:text-gray-100 leading-none">
                                        {att.yesterday.total - att.yesterday.present}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1 justify-center">
                                        <span className="h-1.5 w-1.5 rounded-full bg-red-400 inline-block" />
                                        Total Absent
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── Month navigator ── */}
                    <div className="flex items-center justify-between px-1">
                        <button onClick={() => setDashMonth(subMonths(dashMonth, 1))}
                            className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
                            <ChevronLeft className="h-4 w-4 text-gray-500" />
                        </button>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">
                            {format(dashMonth, "MMMM, yyyy")}
                        </span>
                        <button onClick={() => setDashMonth(addMonths(dashMonth, 1))}
                            className="p-1.5 rounded-full hover:bg-gray-200 dark:hover:bg-zinc-700 transition-colors">
                            <ChevronRight className="h-4 w-4 text-gray-500" />
                        </button>
                    </div>

                    {/* ── Overview ── */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-100">Overview</h3>
                            <Button
                                size="sm" variant="outline"
                                className="h-7 text-xs gap-1 border-gray-300 dark:border-zinc-600"
                                onClick={() => router.push("/dashboard/players/new")}
                            >
                                <Plus className="h-3 w-3" />
                                Add New Player
                            </Button>
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-gray-100 dark:divide-zinc-800">
                            <div className="pr-5">
                                {overviewLeft.map((item) => <OverviewItem key={item.label} {...item} />)}
                            </div>
                            <div className="pl-5">
                                {overviewRight.map((item) => <OverviewItem key={item.label} {...item} />)}
                            </div>
                        </div>
                    </div>

                    {/* ── Calendar ── */}
                    <MiniCalendar />

                    {/* ── Fee Collected ── */}
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border border-gray-200 dark:border-zinc-800 p-5">
                        {/* Tabs */}
                        <div className="flex items-center gap-1 mb-5">
                            {feeTabs.map((t) => (
                                <button key={t} onClick={() => setActiveTab(t)}
                                    className={[
                                        "px-3 py-1 rounded-md text-xs font-medium transition-colors",
                                        activeTab === t
                                            ? "bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-400"
                                            : "text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-zinc-800",
                                    ].join(" ")}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>

                        {/* Header row: amount info + donut charts */}
                        <div className="flex items-start justify-between mb-5">
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-orange-50 dark:bg-orange-950/40 shrink-0 mt-1">
                                    <Repeat2 className="h-4 w-4 text-orange-500" />
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Fee Collected</p>
                                    <p className="text-[10px] text-gray-400">AED</p>
                                    <p className="text-2xl font-bold text-green-600 mt-1 leading-none">22,165</p>
                                    <p className="text-[11px] text-gray-400 mt-0.5">This Month</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <FeeDonut data={paymentModeData} label="Payment Modes" />
                                <FeeDonut data={feeBreakData}    label="AED" />
                                <button className="text-xs text-green-600 hover:text-green-700 font-medium self-start">
                                    View All &rsaquo;
                                </button>
                            </div>
                        </div>

                        {/* Transaction list */}
                        <div className="space-y-4">
                            {mockTransactions.map((t) => (
                                <div key={t.name} className="flex items-start justify-between border-b border-gray-50 dark:border-zinc-800 pb-4 last:border-0 last:pb-0">
                                    <div>
                                        <div className="flex items-center gap-1.5">
                                            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">{t.name}</p>
                                            <span className={`text-[10px] font-semibold ${methodStyle[t.method] || "text-gray-500"}`}>
                                                {t.method}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-0.5">{t.detail}</p>
                                    </div>
                                    <div className="text-right shrink-0 ml-4">
                                        <p className="text-sm font-bold text-green-600">{t.amount}</p>
                                        <p className="text-[10px] text-gray-400 mt-0.5">{t.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>

            {/* ── Right panel ── */}
            <div className="w-[280px] shrink-0 border-l border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-950">
                <RightPanel coaches={coaches} />
            </div>

        </div>
    )
}
