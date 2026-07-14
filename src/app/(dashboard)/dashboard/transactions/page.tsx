"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { CreditCard, Download, Search } from "lucide-react"
import { useState } from "react"

const mockTransactions = [
    { id: "FS301", member: "James Anderson",  package: "Advanced Academy",  amount: 400, date: "2026-07-05", status: "paid"    },
    { id: "FS302", member: "Maria Santos",    package: "Basic Training",    amount: 150, date: "2026-07-04", status: "paid"    },
    { id: "FS303", member: "David Chen",      package: "Elite Programme",   amount: 750, date: "2026-07-03", status: "pending" },
    { id: "FS304", member: "Emma Wilson",     package: "Basic Training",    amount: 150, date: "2026-07-01", status: "paid"    },
    { id: "FS305", member: "Liam Johnson",    package: "Advanced Academy",  amount: 400, date: "2026-06-30", status: "overdue" },
    { id: "FS306", member: "Sophie Brown",    package: "Elite Programme",   amount: 750, date: "2026-06-28", status: "paid"    },
]

const statusStyles: Record<string, string> = {
    paid:    "border-green-500/50 text-green-600",
    pending: "border-amber-500/50 text-amber-600",
    overdue: "border-red-500/50 text-red-600",
}

export default function TransactionsPage() {
    const [search, setSearch] = useState("")
    const filtered = mockTransactions.filter(t =>
        t.member.toLowerCase().includes(search.toLowerCase()) ||
        t.id.toLowerCase().includes(search.toLowerCase())
    )

    const totalPaid    = mockTransactions.filter(t => t.status === "paid").reduce((s, t) => s + t.amount, 0)
    const totalPending = mockTransactions.filter(t => t.status !== "paid").reduce((s, t) => s + t.amount, 0)

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Transactions</h2>
                    <p className="text-sm text-muted-foreground">Fee payments and financial records</p>
                </div>
                <Button size="sm" variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Export
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { label: "Collected This Month", value: `AED ${totalPaid.toLocaleString()}`,    color: "text-green-600" },
                    { label: "Pending / Overdue",    value: `AED ${totalPending.toLocaleString()}`, color: "text-red-500"   },
                    { label: "Total Transactions",   value: mockTransactions.length,                color: "text-blue-600"  },
                ].map(s => (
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
                <Input placeholder="Search by member or ID…" className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
            </div>

            <div className="space-y-2">
                {filtered.map(t => (
                    <Card key={t.id}>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted shrink-0">
                                    <CreditCard className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm">{t.member}</p>
                                    <p className="text-xs text-muted-foreground">{t.package} · {t.date}</p>
                                </div>
                                <div className="flex flex-col items-end gap-1 shrink-0">
                                    <p className="font-bold text-sm">AED {t.amount}</p>
                                    <Badge variant="outline" className={`${statusStyles[t.status]} text-[10px]`}>
                                        {t.status}
                                    </Badge>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
