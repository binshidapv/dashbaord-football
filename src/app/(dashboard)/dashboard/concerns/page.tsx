"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { AlertCircle, CheckCircle2, Clock } from "lucide-react"

const mockConcerns = [
    { id: "1", member: "James Anderson",  subject: "Injury during training",     detail: "My son hurt his knee during Tuesday training. Requesting follow-up.",         date: "2026-07-05", status: "open",        priority: "high"   },
    { id: "2", member: "Maria Santos",    subject: "Coach communication issue",  detail: "Having difficulty reaching the U15 coach regarding my daughter's progress.",   date: "2026-07-03", status: "in_progress", priority: "medium" },
    { id: "3", member: "David Chen",      subject: "Facility complaint",         detail: "The changing room facilities were in poor condition last weekend.",             date: "2026-07-01", status: "resolved",    priority: "low"    },
    { id: "4", member: "Emma Wilson",     subject: "Schedule conflict",          detail: "The new training slot clashes with school exams. Requesting a change.",        date: "2026-06-29", status: "open",        priority: "medium" },
]

const statusIcon: Record<string, React.ReactNode> = {
    open:        <Clock      className="h-4 w-4 text-amber-500" />,
    in_progress: <AlertCircle className="h-4 w-4 text-blue-500" />,
    resolved:    <CheckCircle2 className="h-4 w-4 text-green-500" />,
}

const priorityStyle: Record<string, string> = {
    high:   "border-red-500/50 text-red-600",
    medium: "border-amber-500/50 text-amber-600",
    low:    "border-green-500/50 text-green-600",
}

export default function ConcernsPage() {
    const open       = mockConcerns.filter(c => c.status === "open").length
    const inProgress = mockConcerns.filter(c => c.status === "in_progress").length
    const resolved   = mockConcerns.filter(c => c.status === "resolved").length

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Concerns</h2>
                    <p className="text-sm text-muted-foreground">Member complaints and issues</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { label: "Open",        value: open,       color: "text-amber-600" },
                    { label: "In Progress", value: inProgress, color: "text-blue-600"  },
                    { label: "Resolved",    value: resolved,   color: "text-green-600" },
                ].map(s => (
                    <Card key={s.label}>
                        <CardContent className="p-4">
                            <p className="text-xs text-muted-foreground">{s.label}</p>
                            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="space-y-2">
                {mockConcerns.map(c => (
                    <Card key={c.id}>
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className="mt-0.5 shrink-0">{statusIcon[c.status]}</div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <p className="font-semibold text-sm">{c.subject}</p>
                                        <Badge variant="outline" className={`text-[10px] ${priorityStyle[c.priority]}`}>{c.priority}</Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground mt-0.5">From {c.member} · {c.date}</p>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{c.detail}</p>
                                </div>
                                <Button variant="ghost" size="sm" className="h-7 text-xs shrink-0">
                                    Respond
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
