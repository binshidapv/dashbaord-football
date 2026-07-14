"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { GraduationCap } from "lucide-react"

interface Coach {
    id: string
    name: string
    status: "active" | "inactive"
}

export function CoachesPanel() {
    const { organizationId } = useAuth()
    const [coaches, setCoaches] = useState<Coach[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!organizationId) return
        apiFetch(`/organization/${organizationId}/members`)
            .then((data) => {
                const members = Array.isArray(data?.data) ? data.data : []
                setCoaches(
                    members
                        .filter((m: any) => m.attributes?.role?.name === "COACH")
                        .map((m: any) => ({
                            id: m.id,
                            name: m.attributes?.name || "Unknown",
                            status: m.attributes?.status || "active",
                        }))
                )
            })
            .catch(() => {})
            .finally(() => setIsLoading(false))
    }, [organizationId])

    const present = coaches.filter((c) => c.status === "active").length
    const onLeave = coaches.filter((c) => c.status === "inactive").length

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
                Loading…
            </div>
        )
    }

    return (
        <div className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-center">
                    <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">{present}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">Present</div>
                </div>
                <div className="rounded-lg bg-orange-500/10 border border-orange-500/20 p-3 text-center">
                    <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{onLeave}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">On Leave</div>
                </div>
            </div>

            {coaches.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-24 gap-2 text-muted-foreground">
                    <GraduationCap className="h-8 w-8 opacity-30" />
                    <p className="text-sm">No coaches found</p>
                </div>
            ) : (
                <ScrollArea className="h-44">
                    <div className="space-y-1 pr-2">
                        {coaches.map((coach) => (
                            <div
                                key={coach.id}
                                className="flex items-center justify-between rounded-lg px-2 py-1.5 hover:bg-muted/50 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    <Avatar className="h-7 w-7">
                                        <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
                                            {coach.name
                                                .split(" ")
                                                .map((n) => n[0])
                                                .join("")
                                                .toUpperCase()
                                                .slice(0, 2)}
                                        </AvatarFallback>
                                    </Avatar>
                                    <span className="text-sm font-medium">{coach.name}</span>
                                </div>
                                <Badge
                                    variant="outline"
                                    className={
                                        coach.status === "active"
                                            ? "border-emerald-500/50 text-emerald-600 dark:text-emerald-400 text-[10px] h-5"
                                            : "border-orange-500/50 text-orange-600 dark:text-orange-400 text-[10px] h-5"
                                    }
                                >
                                    {coach.status === "active" ? "Present" : "On Leave"}
                                </Badge>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            )}
        </div>
    )
}
