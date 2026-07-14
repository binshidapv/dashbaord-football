"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
    format, startOfMonth, endOfMonth, eachDayOfInterval,
    addMonths, subMonths, isWeekend,
} from "date-fns"
import {
    Search, Download, ChevronLeft, ChevronRight,
    SlidersHorizontal, UserPlus, LayoutGrid, Check, AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

type AttCell = "P" | "A" | null   // Present | Absent | No session

type ExtraCol = "Phone" | "Email" | "Specialization" | "Batches" | "Joined Date"
const EXTRA_COLS: ExtraCol[] = ["Phone", "Email", "Specialization", "Batches", "Joined Date"]

interface Coach {
    id: string
    name: string
    hasWarning: boolean
    totalSessions: number
    phone: string
    email: string
    specialization: string
    batches: string
    joinedDate: string
    // deterministic attendance stored as array of weekend results
    attendance: ("P" | "A")[]
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_COACHES: Coach[] = [
    { id: "1",  name: "Afsal Shukoor",       hasWarning: false, totalSessions: 8, phone: "+971 551234567", email: "afsal@fc.com",     specialization: "Goalkeeper",  batches: "U12, U15",     joinedDate: "01/01/2024", attendance: ["A","P","A","P","A","P","A","P"] },
    { id: "2",  name: "Ahmed Deca",           hasWarning: false, totalSessions: 8, phone: "+971 521234567", email: "ahmed@fc.com",     specialization: "Defender",    batches: "U17",          joinedDate: "15/03/2023", attendance: ["A","P","P","P","P","P","P","P"] },
    { id: "3",  name: "Ajesh K",              hasWarning: true,  totalSessions: 8, phone: "+971 561234567", email: "ajesh@fc.com",     specialization: "Midfielder",  batches: "U12",          joinedDate: "10/06/2022", attendance: ["A","P","P","P","P","P","P","P"] },
    { id: "4",  name: "Anees",                hasWarning: false, totalSessions: 8, phone: "+971 531234567", email: "anees@fc.com",     specialization: "Forward",     batches: "U15, U17",     joinedDate: "01/09/2023", attendance: ["A","P","P","P","P","P","P","P"] },
    { id: "5",  name: "Attendance Recorder",  hasWarning: false, totalSessions: 8, phone: "+971 581234567", email: "recorder@fc.com",  specialization: "Admin",       batches: "All",          joinedDate: "01/01/2024", attendance: ["P","P","P","P","P","P","P","P"] },
    { id: "6",  name: "Bernard Wambua",       hasWarning: false, totalSessions: 8, phone: "+971 541234567", email: "bernard@fc.com",   specialization: "Winger",      batches: "U12, U17",     joinedDate: "20/07/2023", attendance: ["A","P","P","P","P","P","P","P"] },
    { id: "7",  name: "Denny",                hasWarning: false, totalSessions: 8, phone: "+971 571234567", email: "denny@fc.com",     specialization: "Defender",    batches: "U15",          joinedDate: "05/11/2022", attendance: ["A","A","A","A","A","A","A","A"] },
    { id: "8",  name: "Dilshad",              hasWarning: false, totalSessions: 8, phone: "+971 591234567", email: "dilshad@fc.com",   specialization: "Goalkeeper",  batches: "U12",          joinedDate: "12/02/2024", attendance: ["A","A","A","A","A","A","A","A"] },
    { id: "9",  name: "Irshad",               hasWarning: false, totalSessions: 8, phone: "+971 511234567", email: "irshad@fc.com",    specialization: "Midfielder",  batches: "U17",          joinedDate: "01/01/2023", attendance: ["A","P","A","P","A","P","A","P"] },
    { id: "10", name: "Jaffer",               hasWarning: false, totalSessions: 8, phone: "+971 561111111", email: "jaffer@fc.com",    specialization: "Forward",     batches: "U15",          joinedDate: "03/05/2023", attendance: ["A","P","P","P","P","P","A","P"] },
    { id: "11", name: "Jishar Mon",           hasWarning: true,  totalSessions: 9, phone: "+971 502222222", email: "jishar@fc.com",    specialization: "Head Coach",  batches: "U12, U15, U17",joinedDate: "01/06/2020", attendance: ["A","P","P","P","P","P","P","P","P"] },
    { id: "12", name: "Leo",                  hasWarning: false, totalSessions: 8, phone: "+971 503333333", email: "leo@fc.com",       specialization: "Winger",      batches: "U12",          joinedDate: "14/08/2023", attendance: ["A","P","P","P","P","P","A","P"] },
    { id: "13", name: "Noufal",               hasWarning: false, totalSessions: 8, phone: "+971 504444444", email: "noufal@fc.com",    specialization: "Midfielder",  batches: "U17",          joinedDate: "22/11/2022", attendance: ["A","P","P","P","P","P","P","P"] },
    { id: "14", name: "Rafeeq",               hasWarning: false, totalSessions: 8, phone: "+971 505555555", email: "rafeeq@fc.com",    specialization: "Defender",    batches: "U15",          joinedDate: "10/01/2024", attendance: ["A","P","P","P","A","P","P","P"] },
    { id: "15", name: "Salman",               hasWarning: false, totalSessions: 8, phone: "+971 506666666", email: "salman@fc.com",    specialization: "Forward",     batches: "U12, U15",     joinedDate: "30/03/2023", attendance: ["A","P","P","P","P","P","P","P"] },
]

function getAttCell(coach: Coach, weekendIndex: number): AttCell {
    if (weekendIndex < 0 || weekendIndex >= coach.attendance.length) return null
    return coach.attendance[weekendIndex]
}

// ─── Attendance cell ──────────────────────────────────────────────────────────

function Cell({ val }: { val: AttCell }) {
    if (val === null) return <td className="w-14 border-r border-gray-100 dark:border-zinc-800" />

    if (val === "P") return (
        <td className="w-14 border-r border-gray-100 dark:border-zinc-800 px-1 py-2">
            <div className="flex items-center justify-center w-8 h-7 rounded bg-green-500 mx-auto">
                <span className="text-[11px] font-bold text-white">P</span>
            </div>
        </td>
    )

    return (
        <td className="w-14 border-r border-gray-100 dark:border-zinc-800 px-1 py-2">
            <div className="flex items-center justify-center w-8 h-7 rounded bg-red-500 mx-auto">
                <span className="text-[11px] font-bold text-white">A</span>
            </div>
        </td>
    )
}

// ─── Column Visibility dropdown ───────────────────────────────────────────────

function ColVisibilityDropdown({ visible, onChange }: {
    visible: Set<ExtraCol>
    onChange: (col: ExtraCol) => void
}) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener("mousedown", handler)
        return () => document.removeEventListener("mousedown", handler)
    }, [])

    const selectAll = () => EXTRA_COLS.forEach((c) => { if (!visible.has(c)) onChange(c) })
    const clearAll  = () => EXTRA_COLS.forEach((c) => { if (visible.has(c)) onChange(c) })

    return (
        <div ref={ref} className="relative shrink-0">
            <button
                onClick={() => setOpen((o) => !o)}
                className={cn(
                    "flex h-9 items-center gap-1.5 px-2.5 rounded-lg border transition-colors",
                    open
                        ? "border-gray-800 dark:border-gray-300 bg-gray-50 dark:bg-zinc-800"
                        : "border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800"
                )}
            >
                <LayoutGrid className="h-4 w-4 text-gray-500" />
                <ChevronLeft className={cn("h-3 w-3 text-gray-400 transition-transform", open ? "rotate-[90deg]" : "rotate-[-90deg]")} />
            </button>

            {open && (
                <div className="absolute left-0 top-11 z-50 w-56 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg p-4">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Column Visibility</p>
                    <div className="flex items-center gap-3 mb-3">
                        <button onClick={selectAll} className="text-xs text-blue-500 hover:text-blue-600 font-medium">Select All {EXTRA_COLS.length}</button>
                        <button onClick={clearAll}  className="text-xs text-blue-500 hover:text-blue-600 font-medium">Clear</button>
                    </div>
                    <div className="space-y-2.5">
                        {EXTRA_COLS.map((col) => (
                            <label key={col} className="flex items-center gap-3 cursor-pointer group" onClick={() => onChange(col)}>
                                <div className={cn(
                                    "h-4 w-4 rounded border flex items-center justify-center transition-colors shrink-0",
                                    visible.has(col) ? "bg-green-600 border-green-600" : "border-gray-300 dark:border-zinc-600 group-hover:border-gray-400"
                                )}>
                                    {visible.has(col) && <Check className="h-3 w-3 text-white" />}
                                </div>
                                <span className="text-sm font-medium text-gray-700 dark:text-gray-200">{col}</span>
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

function colValue(coach: Coach, col: ExtraCol): string {
    switch (col) {
        case "Phone":          return coach.phone
        case "Email":          return coach.email
        case "Specialization": return coach.specialization
        case "Batches":        return coach.batches
        case "Joined Date":    return coach.joinedDate
    }
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function CoachesPage() {
    const router                    = useRouter()
    const [month, setMonth]         = useState(new Date())
    const [search, setSearch]       = useState("")
    const [visibleCols, setVisible] = useState<Set<ExtraCol>>(new Set())

    const toggleCol = (col: ExtraCol) =>
        setVisible((prev) => {
            const next = new Set(prev)
            next.has(col) ? next.delete(col) : next.add(col)
            return next
        })

    const days = useMemo(() =>
        eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) }),
    [month])

    // Track weekend index per day for attendance lookup
    const weekendDays = useMemo(() =>
        days.reduce<{ day: Date; idx: number }[]>((acc, d) => {
            if (isWeekend(d)) acc.push({ day: d, idx: acc.length })
            return acc
        }, []),
    [days])

    const filtered = useMemo(() =>
        MOCK_COACHES.filter((c) =>
            c.name.toLowerCase().includes(search.toLowerCase())
        ),
    [search])

    // Aggregate per day (present | absent)
    const dayAgg = useMemo(() =>
        days.map((day) => {
            if (!isWeekend(day)) return null
            const wIdx = weekendDays.findIndex((w) => w.day.getDate() === day.getDate())
            const present = filtered.filter((c) => getAttCell(c, wIdx) === "P").length
            const absent  = filtered.filter((c) => getAttCell(c, wIdx) === "A").length
            return { present, absent }
        }),
    [days, weekendDays, filtered])

    const activeCols = EXTRA_COLS.filter((c) => visibleCols.has(c))

    return (
        <div className="-m-6 flex flex-col bg-white dark:bg-zinc-900" style={{ minHeight: "calc(100vh - 56px)" }}>

            {/* ── Toolbar ── */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-200 dark:border-zinc-800">
                <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100 shrink-0">Coaches & Attendance</h1>

                <button
                    onClick={() => router.push("/dashboard/coaches/new")}
                    title="Add Coach"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 dark:border-zinc-700 hover:bg-green-50 dark:hover:bg-green-950/30 hover:border-green-400 transition-colors shrink-0"
                >
                    <UserPlus className="h-4 w-4 text-gray-500" />
                </button>

                <ColVisibilityDropdown visible={visibleCols} onChange={toggleCol} />

                <div className="flex-1" />

                <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors shrink-0">
                    <Download className="h-4 w-4 text-gray-500" />
                </button>

                <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => setMonth(subMonths(month, 1))}
                        className="h-7 w-7 flex items-center justify-center rounded border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                        <ChevronLeft className="h-3.5 w-3.5 text-gray-500" />
                    </button>
                    <span className="text-sm font-semibold text-gray-700 dark:text-gray-200 min-w-[90px] text-center">
                        {format(month, "MMMM, yyyy")}
                    </span>
                    <button onClick={() => setMonth(addMonths(month, 1))}
                        className="h-7 w-7 flex items-center justify-center rounded border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors">
                        <ChevronRight className="h-3.5 w-3.5 text-gray-500" />
                    </button>
                </div>
            </div>

            {/* ── Grid ── */}
            <div className="flex-1 overflow-auto">
                <table className="border-collapse min-w-full">
                    <thead className="sticky top-0 z-20">

                        {/* Header row */}
                        <tr className="bg-gray-50 dark:bg-zinc-800 border-b border-gray-200 dark:border-zinc-700">
                            <th className="sticky left-0 z-30 bg-gray-50 dark:bg-zinc-800 border-r border-gray-200 dark:border-zinc-700 px-4 py-2.5 text-left min-w-[240px] w-[240px]">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                                        Coaches ({filtered.length})
                                    </span>
                                    <SlidersHorizontal className="h-3.5 w-3.5 text-gray-400" />
                                </div>
                            </th>

                            {/* Extra visible columns */}
                            {activeCols.map((col) => (
                                <th key={col} className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2.5 text-left min-w-[140px] whitespace-nowrap">
                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{col}</span>
                                </th>
                            ))}

                            {/* Monthly attendance sub-col */}
                            <th className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2.5 min-w-[90px] w-[90px] text-center">
                                <span className="text-[10px] font-semibold text-gray-500 dark:text-gray-400 leading-tight block">Monthly<br />Attendance</span>
                            </th>

                            {/* Day columns */}
                            {days.map((day) => (
                                <th key={day.toISOString()}
                                    className={cn(
                                        "border-r border-gray-100 dark:border-zinc-800 w-14 px-1 py-2",
                                        isWeekend(day) ? "bg-green-50 dark:bg-green-950/20" : ""
                                    )}>
                                    <div className="flex flex-col items-center gap-0.5">
                                        <span className="text-[10px] font-bold text-gray-600 dark:text-gray-300">{format(day, "dd")}</span>
                                        <span className="text-[9px] text-gray-400 uppercase">{format(day, "EEE")}</span>
                                    </div>
                                </th>
                            ))}
                        </tr>

                        {/* Aggregate row */}
                        <tr className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-700">
                            <td className="sticky left-0 z-30 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-700 px-4 py-2">
                                <p className="text-xs font-bold text-gray-600 dark:text-gray-300">
                                    {filtered.reduce((s, c) => s + c.attendance.filter((a) => a === "P").length, 0)}
                                </p>
                                <p className="text-[10px] text-gray-400">
                                    <span className="text-green-600 font-semibold">
                                        {filtered.reduce((s, c) => s + c.attendance.filter((a) => a === "P").length, 0)}
                                    </span>
                                    {" | "}
                                    <span className="text-red-500 font-semibold">
                                        {filtered.reduce((s, c) => s + c.attendance.filter((a) => a === "A").length, 0)}
                                    </span>
                                </p>
                            </td>
                            {activeCols.map((col) => (
                                <td key={col} className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2" />
                            ))}
                            <td className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2" />
                            {days.map((day, i) => {
                                const agg = dayAgg[i]
                                return (
                                    <td key={day.toISOString()}
                                        className={cn(
                                            "border-r border-gray-100 dark:border-zinc-800 text-center py-2 text-[10px]",
                                            isWeekend(day) ? "bg-green-50/50 dark:bg-green-950/10" : ""
                                        )}>
                                        {agg ? (
                                            <>
                                                <span className="text-green-600 font-semibold">{agg.present}</span>
                                                <span className="text-gray-400">|</span>
                                                <span className="text-red-500 font-semibold">{agg.absent}</span>
                                            </>
                                        ) : (
                                            <span className="text-gray-300 dark:text-zinc-600">0|0</span>
                                        )}
                                    </td>
                                )
                            })}
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((coach) => {
                            const present = coach.attendance.filter((a) => a === "P").length
                            const absent  = coach.attendance.filter((a) => a === "A").length

                            return (
                                <tr key={coach.id}
                                    className="border-b border-gray-100 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800/50 group">

                                    {/* Sticky name column */}
                                    <td className="sticky left-0 z-10 bg-white dark:bg-zinc-900 group-hover:bg-gray-50 dark:group-hover:bg-zinc-800/50 border-r border-gray-200 dark:border-zinc-700 px-4 py-3 min-w-[240px] w-[240px]">
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-xs font-semibold text-gray-800 dark:text-gray-100">{coach.name}</span>
                                            {coach.hasWarning && (
                                                <AlertCircle className="h-3.5 w-3.5 text-red-500 shrink-0" />
                                            )}
                                        </div>
                                    </td>

                                    {/* Extra visible columns */}
                                    {activeCols.map((col) => (
                                        <td key={col} className="border-r border-gray-200 dark:border-zinc-700 px-3 py-3 text-xs text-gray-600 dark:text-gray-300 min-w-[140px] whitespace-nowrap">
                                            {colValue(coach, col)}
                                        </td>
                                    ))}

                                    {/* Monthly attendance */}
                                    <td className="border-r border-gray-200 dark:border-zinc-700 px-3 py-3 text-center">
                                        <p className="text-xs font-bold text-gray-700 dark:text-gray-200">{coach.totalSessions}</p>
                                        <p className="text-[10px] mt-0.5">
                                            <span className="text-green-600 font-semibold">{present}</span>
                                            <span className="text-gray-400">|</span>
                                            <span className="text-red-500 font-semibold">{absent}</span>
                                        </p>
                                    </td>

                                    {/* Day cells */}
                                    {days.map((day) => {
                                        if (!isWeekend(day)) return <td key={day.toISOString()} className="w-14 border-r border-gray-100 dark:border-zinc-800" />
                                        const wIdx = weekendDays.findIndex((w) => w.day.getDate() === day.getDate())
                                        return <Cell key={day.toISOString()} val={getAttCell(coach, wIdx)} />
                                    })}
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
