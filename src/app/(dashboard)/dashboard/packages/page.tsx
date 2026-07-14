"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Package, Plus } from "lucide-react"

const mockPackages = [
    { id: "1", name: "Basic Training",    duration: "1 Month",  price: 150,  sessions: 12, status: "active",   enrolled: 34 },
    { id: "2", name: "Advanced Academy",  duration: "3 Months", price: 400,  sessions: 36, status: "active",   enrolled: 22 },
    { id: "3", name: "Elite Programme",   duration: "6 Months", price: 750,  sessions: 72, status: "active",   enrolled: 15 },
    { id: "4", name: "Summer Intensive",  duration: "2 Weeks",  price: 120,  sessions: 10, status: "inactive", enrolled: 0  },
]

export default function PackagesPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Packages</h2>
                    <p className="text-sm text-muted-foreground">Training packages and subscription plans</p>
                </div>
                <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Package
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                {[
                    { label: "Active Packages", value: mockPackages.filter(p => p.status === "active").length, color: "text-green-600" },
                    { label: "Total Enrolled",  value: mockPackages.reduce((s, p) => s + p.enrolled, 0),       color: "text-blue-600"  },
                    { label: "Inactive",        value: mockPackages.filter(p => p.status === "inactive").length, color: "text-gray-500" },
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
                {mockPackages.map(pkg => (
                    <Card key={pkg.id}>
                        <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 shrink-0">
                                    <Package className="h-5 w-5 text-green-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold text-sm">{pkg.name}</p>
                                    <p className="text-xs text-muted-foreground">{pkg.duration} · {pkg.sessions} sessions · {pkg.enrolled} enrolled</p>
                                </div>
                                <div className="text-right shrink-0">
                                    <p className="font-bold text-sm">AED {pkg.price}</p>
                                    <Badge variant="outline" className={`text-[10px] mt-1 ${pkg.status === "active" ? "border-green-500/50 text-green-600" : "text-muted-foreground"}`}>
                                        {pkg.status}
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
