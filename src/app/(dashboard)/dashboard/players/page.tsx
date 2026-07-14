"use client"

import { useState, useMemo, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import {
    format, startOfMonth, endOfMonth, eachDayOfInterval,
    addMonths, subMonths, isWeekend,
} from "date-fns"
import {
    Search, Download, ChevronLeft, ChevronRight,
    SlidersHorizontal, Users, LayoutGrid, Ban, Check,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ─── Types ────────────────────────────────────────────────────────────────────

type PlayerStatus = "enabled" | "disabled" | "paused"
type AttCell = "P" | "U" | "N" | null

type ExtraCol = "Centres" | "Batches" | "Days & Time" | "Coaches" | "Package Details" | "Fee Status"

const EXTRA_COLS: ExtraCol[] = ["Centres", "Batches", "Days & Time", "Coaches", "Package Details", "Fee Status"]

interface Player {
    id: string
    code: string
    name: string
    phone: string
    status: PlayerStatus
    totalSessions: number
    centre: string
    batch: string
    daysTime: string
    coach: string
    packageDetail: string
    feeStatus: "Paid" | "Due" | "Partial"
}

// ─── Mock data ────────────────────────────────────────────────────────────────

const MOCK_PLAYERS: Player[] = [
    { id: "1",  code: "FS179", name: "Aabis Basheer",            phone: "+971 582846397", status: "enabled",  totalSessions: 8, centre: "Main Ground",    batch: "U15 Batch A", daysTime: "Sat–Sun 08:00", coach: "Jishar Mon",   packageDetail: "Coaching 3M", feeStatus: "Paid"    },
    { id: "2",  code: "FS052", name: "Aadi Jain",                phone: "+971 543432727", status: "enabled",  totalSessions: 8, centre: "Main Ground",    batch: "U15 Batch B", daysTime: "Sat–Sun 09:00", coach: "Jishar Mon",   packageDetail: "Coaching 3M", feeStatus: "Due"     },
    { id: "3",  code: "FS009", name: "Aafin Roash",              phone: "+971 567487958", status: "enabled",  totalSessions: 8, centre: "Training Annex", batch: "U12 Batch A", daysTime: "Sat–Sun 08:00", coach: "Ravi Kumar",   packageDetail: "Coaching 1M", feeStatus: "Paid"    },
    { id: "4",  code: "FS210", name: "AAHAN VENKITTA BAIJU",     phone: "+971 509452284", status: "disabled", totalSessions: 8, centre: "Main Ground",    batch: "U17 Batch A", daysTime: "Sat–Sun 10:00", coach: "Jishar Mon",   packageDetail: "Coaching 3M", feeStatus: "Due"     },
    { id: "5",  code: "FS358", name: "AAHAN VINAY BEDEKAR",      phone: "+971 502072066", status: "paused",   totalSessions: 8, centre: "Indoor Hall",    batch: "U12 Batch B", daysTime: "Sat–Sun 08:00", coach: "Alex George",  packageDetail: "Coaching 6M", feeStatus: "Partial" },
    { id: "6",  code: "FS230", name: "AARANKH VYSAKH",           phone: "+971 561769341", status: "paused",   totalSessions: 8, centre: "Indoor Hall",    batch: "U15 Batch A", daysTime: "Sat–Sun 09:00", coach: "Alex George",  packageDetail: "Coaching 3M", feeStatus: "Due"     },
    { id: "7",  code: "FS199", name: "Aarav Rahul Shankar Nair", phone: "+971 563731915", status: "disabled", totalSessions: 8, centre: "Training Annex", batch: "U17 Batch B", daysTime: "Sat–Sun 10:00", coach: "Ravi Kumar",   packageDetail: "Coaching 1M", feeStatus: "Paid"    },
    { id: "8",  code: "FS235", name: "AARON ALOYSIUS BONIFACE",  phone: "+971 503674590", status: "disabled", totalSessions: 8, centre: "Main Ground",    batch: "U12 Batch A", daysTime: "Sat–Sun 08:00", coach: "Jishar Mon",   packageDetail: "Coaching 3M", feeStatus: "Paid"    },
    { id: "9",  code: "FS045", name: "AARON ANIL MATTAMMEL",     phone: "+971 551234567", status: "paused",   totalSessions: 8, centre: "Main Ground",    batch: "U15 Batch B", daysTime: "Sat–Sun 09:00", coach: "Ravi Kumar",   packageDetail: "Coaching 6M", feeStatus: "Due"     },
    { id: "10", code: "FS112", name: "AAYAN SHEIKH",             phone: "+971 521234567", status: "enabled",  totalSessions: 8, centre: "Training Annex", batch: "U17 Batch A", daysTime: "Sat–Sun 10:00", coach: "Alex George",  packageDetail: "Coaching 3M", feeStatus: "Paid"    },
    { id: "11", code: "FS089", name: "Abdul Rahman Al Farsi",    phone: "+971 561234567", status: "enabled",  totalSessions: 8, centre: "Main Ground",    batch: "U12 Batch A", daysTime: "Sat–Sun 08:00", coach: "Jishar Mon",   packageDetail: "Coaching 1M", feeStatus: "Partial" },
    { id: "12", code: "FS134", name: "ABHIJEET SHARMA",          phone: "+971 581234567", status: "enabled",  totalSessions: 8, centre: "Indoor Hall",    batch: "U15 Batch A", daysTime: "Sat–Sun 09:00", coach: "Ravi Kumar",   packageDetail: "Coaching 3M", feeStatus: "Paid"    },
    { id: "13", code: "FS278", name: "ABHINAV KRISHNA",          phone: "+971 591234567", status: "disabled", totalSessions: 8, centre: "Training Annex", batch: "U17 Batch B", daysTime: "Sat–Sun 10:00", coach: "Alex George",  packageDetail: "Coaching 6M", feeStatus: "Due"     },
    { id: "14", code: "FS301", name: "ADAM RASHID",              phone: "+971 523456789", status: "enabled",  totalSessions: 8, centre: "Main Ground",    batch: "U12 Batch B", daysTime: "Sat–Sun 08:00", coach: "Jishar Mon",   packageDetail: "Coaching 1M", feeStatus: "Paid"    },
    { id: "15", code: "FS322", name: "ADIL HASSAN KHAN",         phone: "+971 531234567", status: "enabled",  totalSessions: 8, centre: "Indoor Hall",    batch: "U15 Batch A", daysTime: "Sat–Sun 09:00", coach: "Ravi Kumar",   packageDetail: "Coaching 3M", feeStatus: "Paid"    },
]

function getAttCell(playerIdx: number, day: Date, status: PlayerStatus): AttCell {
    if (!isWeekend(day)) return null
    if (status === "disabled" || status === "paused") return "N"
    const seed = (playerIdx * 13 + day.getDate() * 7) % 10
    return seed < 7 ? "P" : "U"
}

// ─── Attendance cell ──────────────────────────────────────────────────────────

function Cell({ val, status }: { val: AttCell; status: PlayerStatus }) {
    if (val === null) return <td className="w-14 border-r border-gray-100 dark:border-zinc-800" />

    if (val === "N") {
        const isPaused = status === "paused"
        return (
            <td className="w-14 border-r border-gray-100 dark:border-zinc-800 px-1 py-2">
                <div className={cn(
                    "flex items-center justify-center w-8 h-7 rounded mx-auto",
                    isPaused ? "bg-blue-50 dark:bg-blue-950/40" : "bg-gray-100 dark:bg-zinc-800"
                )}>
                    <Ban className={cn("h-3.5 w-3.5", isPaused ? "text-blue-400" : "text-gray-400")} />
                </div>
            </td>
        )
    }
    if (val === "P") {
        return (
            <td className="w-14 border-r border-gray-100 dark:border-zinc-800 px-1 py-2">
                <div className="flex items-center justify-center w-8 h-7 rounded bg-green-500 mx-auto">
                    <span className="text-[11px] font-bold text-white">P</span>
                </div>
            </td>
        )
    }
    return (
        <td className="w-14 border-r border-gray-100 dark:border-zinc-800 px-1 py-2">
            <div className="flex items-center justify-center w-8 h-7 rounded border border-gray-300 dark:border-zinc-600 mx-auto">
                <span className="text-[11px] font-medium text-gray-400">U</span>
            </div>
        </td>
    )
}

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: PlayerStatus }) {
    const cls = {
        enabled:  "text-green-600 bg-green-50 dark:bg-green-950/40 border-green-200 dark:border-green-800",
        disabled: "text-red-500 bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800",
        paused:   "text-gray-500 bg-gray-100 dark:bg-zinc-800 border-gray-200 dark:border-zinc-700",
    }[status]
    return (
        <span className={cn("inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-semibold capitalize", cls)}>
            {status}
            <ChevronLeft className="h-2.5 w-2.5 rotate-[-90deg]" />
        </span>
    )
}

// ─── Fee status badge ─────────────────────────────────────────────────────────

function FeeBadge({ status }: { status: Player["feeStatus"] }) {
    const cls = {
        Paid:    "text-green-600 bg-green-50 dark:bg-green-950/40",
        Due:     "text-red-500 bg-red-50 dark:bg-red-950/40",
        Partial: "text-amber-600 bg-amber-50 dark:bg-amber-950/40",
    }[status]
    return (
        <span className={cn("px-1.5 py-0.5 rounded text-[10px] font-semibold", cls)}>
            {status}
        </span>
    )
}

// ─── Column Visibility dropdown ───────────────────────────────────────────────

function ColVisibilityDropdown({
    visible, onChange,
}: {
    visible: Set<ExtraCol>
    onChange: (col: ExtraCol) => void
}) {
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function onClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
        }
        document.addEventListener("mousedown", onClickOutside)
        return () => document.removeEventListener("mousedown", onClickOutside)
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
                <div className="absolute left-0 top-11 z-50 w-60 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 shadow-lg p-4">
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">Column Visibility</p>
                    <div className="flex items-center gap-3 mb-3">
                        <button onClick={selectAll} className="text-xs text-blue-500 hover:text-blue-600 font-medium">
                            Select All {EXTRA_COLS.length}
                        </button>
                        <button onClick={clearAll} className="text-xs text-blue-500 hover:text-blue-600 font-medium">
                            Clear
                        </button>
                    </div>
                    <div className="space-y-2.5">
                        {EXTRA_COLS.map((col) => (
                            <label key={col} className="flex items-center gap-3 cursor-pointer group">
                                <div
                                    onClick={() => onChange(col)}
                                    className={cn(
                                        "h-4 w-4 rounded border flex items-center justify-center transition-colors shrink-0",
                                        visible.has(col)
                                            ? "bg-green-600 border-green-600"
                                            : "border-gray-300 dark:border-zinc-600 group-hover:border-gray-400"
                                    )}
                                >
                                    {visible.has(col) && <Check className="h-3 w-3 text-white" />}
                                </div>
                                <span
                                    onClick={() => onChange(col)}
                                    className="text-sm font-medium text-gray-700 dark:text-gray-200"
                                >
                                    {col}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function colValue(player: Player, col: ExtraCol): string {
    switch (col) {
        case "Centres":         return player.centre
        case "Batches":         return player.batch
        case "Days & Time":     return player.daysTime
        case "Coaches":         return player.coach
        case "Package Details": return player.packageDetail
        case "Fee Status":      return player.feeStatus
    }
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function PlayersPage() {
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

    const filtered = useMemo(() =>
        MOCK_PLAYERS.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase()) ||
            p.code.toLowerCase().includes(search.toLowerCase())
        ),
    [search])

    const dayTotals = useMemo(() =>
        days.map((day) =>
            filtered.reduce((sum, p, pi) => {
                const cell = getAttCell(pi, day, p.status)
                return sum + (cell === "P" ? 1 : 0)
            }, 0)
        ),
    [days, filtered])

    const activeCols = EXTRA_COLS.filter((c) => visibleCols.has(c))

    return (
        <div className="-m-6 flex flex-col bg-white dark:bg-zinc-900" style={{ minHeight: "calc(100vh - 56px)" }}>

            {/* ── Toolbar ── */}
            <div className="flex items-center gap-3 px-5 py-3 border-b border-gray-200 dark:border-zinc-800">

                <div className="relative w-[340px] shrink-0">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-gray-400" />
                    <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search in players…"
                        className="w-full h-9 pl-9 pr-4 rounded-full border border-gray-200 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-800 text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500"
                    />
                </div>

                <button
                    onClick={() => router.push("/dashboard/players/new")}
                    title="Add Player"
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 dark:border-zinc-700 hover:bg-green-50 dark:hover:bg-green-950/30 hover:border-green-400 transition-colors shrink-0">
                    <Users className="h-4 w-4 text-gray-500" />
                </button>

                <ColVisibilityDropdown visible={visibleCols} onChange={toggleCol} />

                <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 dark:border-zinc-700 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors shrink-0">
                    <SlidersHorizontal className="h-4 w-4 text-gray-500" />
                </button>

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

                        {/* Column headers */}
                        <tr className="bg-gray-50 dark:bg-zinc-800 border-b border-gray-200 dark:border-zinc-700">
                            <th className="sticky left-0 z-30 bg-gray-50 dark:bg-zinc-800 border-r border-gray-200 dark:border-zinc-700 px-4 py-2.5 text-left min-w-[300px] w-[300px]">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                                        Players ({filtered.length})
                                    </span>
                                    <SlidersHorizontal className="h-3.5 w-3.5 text-gray-400" />
                                </div>
                            </th>
                            {/* Extra visible columns */}
                            {activeCols.map((col) => (
                                <th key={col} className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2.5 text-left min-w-[120px] whitespace-nowrap">
                                    <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{col}</span>
                                </th>
                            ))}
                            <th className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2.5 min-w-[80px] w-[80px]">
                                <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
                                    {format(month, "MMM yyyy")}
                                </span>
                            </th>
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

                        {/* Totals row */}
                        <tr className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-700 text-xs">
                            <td className="sticky left-0 z-30 bg-white dark:bg-zinc-900 border-r border-gray-200 dark:border-zinc-700 px-4 py-2 text-gray-400 font-medium">
                                Totals
                            </td>
                            {activeCols.map((col) => (
                                <td key={col} className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2" />
                            ))}
                            <td className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2 text-center text-gray-500 font-semibold">
                                {dayTotals.reduce((a, b) => a + b, 0)}
                            </td>
                            {days.map((day, i) => (
                                <td key={day.toISOString()}
                                    className={cn(
                                        "border-r border-gray-100 dark:border-zinc-800 text-center py-2 text-[11px]",
                                        isWeekend(day) ? "bg-green-50/50 dark:bg-green-950/10" : ""
                                    )}>
                                    <span className={dayTotals[i] > 0 ? "text-green-600 font-semibold" : "text-gray-300 dark:text-zinc-600"}>
                                        {dayTotals[i] || "0"}
                                    </span>
                                </td>
                            ))}
                        </tr>
                    </thead>

                    <tbody>
                        {filtered.map((player, pi) => {
                            const present = days.filter((d) => getAttCell(pi, d, player.status) === "P").length
                            const absent  = days.filter((d) => getAttCell(pi, d, player.status) === "U").length

                            return (
                                <tr key={player.id}
                                    className="border-b border-gray-100 dark:border-zinc-800 hover:bg-gray-50 dark:hover:bg-zinc-800/50 group">

                                    {/* Sticky player info */}
                                    <td className="sticky left-0 z-10 bg-white dark:bg-zinc-900 group-hover:bg-gray-50 dark:group-hover:bg-zinc-800/50 border-r border-gray-200 dark:border-zinc-700 px-4 py-2.5 min-w-[300px] w-[300px]">
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="min-w-0">
                                                <p className="text-xs font-semibold text-gray-800 dark:text-gray-100 truncate">{player.name}</p>
                                                <p className="text-[10px] text-gray-400 mt-0.5">{player.code}</p>
                                                <p className="text-[10px] text-gray-400 mt-0.5">📞 {player.phone}</p>
                                            </div>
                                            <div className="shrink-0 flex flex-col items-end gap-1">
                                                <StatusBadge status={player.status} />
                                                <span className="text-[10px] font-semibold text-gray-500">{player.totalSessions}</span>
                                                <span className="text-[10px] text-gray-400">
                                                    <span className="text-green-600 font-semibold">{present}</span>
                                                    {" | "}
                                                    <span className="text-red-400 font-semibold">{absent}</span>
                                                </span>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Extra visible columns */}
                                    {activeCols.map((col) => (
                                        <td key={col} className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2.5 text-xs text-gray-600 dark:text-gray-300 min-w-[120px] whitespace-nowrap">
                                            {col === "Fee Status"
                                                ? <FeeBadge status={player.feeStatus} />
                                                : colValue(player, col)
                                            }
                                        </td>
                                    ))}

                                    {/* Month summary */}
                                    <td className="border-r border-gray-200 dark:border-zinc-700 px-3 py-2 text-center">
                                        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">{present}</span>
                                        <span className="text-[10px] text-gray-400 ml-0.5">/ {player.totalSessions}</span>
                                    </td>

                                    {/* Day cells */}
                                    {days.map((day) => (
                                        <Cell
                                            key={day.toISOString()}
                                            val={isWeekend(day) ? getAttCell(pi, day, player.status) : null}
                                            status={player.status}
                                        />
                                    ))}
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
