"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageSquare, Search, User } from "lucide-react"
import { useState } from "react"

const mockEnquiries = [
    {
        id: "1",
        name: "James Anderson",
        email: "j.anderson@email.com",
        message: "Interested in enrolling my son (age 12) for the U13 academy programme.",
        date: "2026-07-05",
        status: "new",
        category: "Enrolment",
    },
    {
        id: "2",
        name: "Maria Santos",
        email: "maria.s@email.com",
        message: "I would like to know about the coaching staff and training schedule for U15.",
        date: "2026-07-04",
        status: "in_progress",
        category: "Information",
    },
    {
        id: "3",
        name: "David Chen",
        email: "d.chen@email.com",
        message: "Can you provide details on trial sessions available for the summer?",
        date: "2026-07-03",
        status: "resolved",
        category: "Trials",
    },
    {
        id: "4",
        name: "Emma Wilson",
        email: "emma.w@email.com",
        message: "Is there a girls programme available? My daughter is 10 years old.",
        date: "2026-07-01",
        status: "new",
        category: "Enrolment",
    },
]

const statusStyles: Record<string, string> = {
    new:         "border-blue-500/50 text-blue-600 dark:text-blue-400",
    in_progress: "border-amber-500/50 text-amber-600 dark:text-amber-400",
    resolved:    "border-emerald-500/50 text-emerald-600 dark:text-emerald-400",
}

const statusLabels: Record<string, string> = {
    new:         "New",
    in_progress: "In Progress",
    resolved:    "Resolved",
}

export default function EnquiriesPage() {
    const [search, setSearch] = useState("")

    const filtered = mockEnquiries.filter(
        (e) =>
            e.name.toLowerCase().includes(search.toLowerCase()) ||
            e.email.toLowerCase().includes(search.toLowerCase()) ||
            e.category.toLowerCase().includes(search.toLowerCase())
    )

    const counts = {
        new:         mockEnquiries.filter((e) => e.status === "new").length,
        in_progress: mockEnquiries.filter((e) => e.status === "in_progress").length,
        resolved:    mockEnquiries.filter((e) => e.status === "resolved").length,
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Enquiries</h2>
                    <p className="text-sm text-muted-foreground">Manage incoming enquiries from prospective members</p>
                </div>
                <Button size="sm" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    New Enquiry
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { label: "New",         value: counts.new,         color: "text-blue-600 dark:text-blue-400" },
                    { label: "In Progress", value: counts.in_progress, color: "text-amber-600 dark:text-amber-400" },
                    { label: "Resolved",    value: counts.resolved,    color: "text-emerald-600 dark:text-emerald-400" },
                ].map((s) => (
                    <Card key={s.label}>
                        <CardContent className="p-4">
                            <p className="text-xs text-muted-foreground">{s.label}</p>
                            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                    placeholder="Search by name, email or category…"
                    className="pl-9"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="space-y-2">
                {filtered.map((enq) => (
                    <Card key={enq.id}>
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted shrink-0">
                                    <User className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <span className="font-semibold text-sm">{enq.name}</span>
                                        <span className="text-xs text-muted-foreground">{enq.email}</span>
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{enq.message}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="outline" className="text-[10px]">{enq.category}</Badge>
                                        <span className="text-[10px] text-muted-foreground">{enq.date}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-2 shrink-0">
                                    <Badge
                                        variant="outline"
                                        className={`${statusStyles[enq.status]} text-[10px]`}
                                    >
                                        {statusLabels[enq.status]}
                                    </Badge>
                                    <Button variant="ghost" size="sm" className="h-7 text-xs">
                                        Reply
                                    </Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {filtered.length === 0 && (
                    <div className="flex flex-col items-center justify-center py-12 text-muted-foreground gap-2">
                        <MessageSquare className="h-10 w-10 opacity-30" />
                        <p className="text-sm">No enquiries found</p>
                    </div>
                )}
            </div>
        </div>
    )
}
