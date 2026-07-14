"use client"

import { useEffect, useState } from "react"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"
import { CalendarDays, MapPin } from "lucide-react"
import { format, parseISO } from "date-fns"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Training {
    id: string
    title: string
    date: string
    location: string
    teamName: string
}

export function UpcomingTrainingsPanel() {
    const { organizationId } = useAuth()
    const [trainings, setTrainings] = useState<Training[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!organizationId) return
        apiFetch(`/organization/${organizationId}/team`)
            .then(async (teamsData) => {
                const teams = Array.isArray(teamsData?.data) ? teamsData.data : []
                const all = await Promise.all(
                    teams.map(async (team: any) => {
                        try {
                            const tData = await apiFetch(
                                `/organization/${organizationId}/team/${team.id}/training/upcoming`
                            )
                            const sessions = Array.isArray(tData?.data) ? tData.data : []
                            return sessions.map((s: any) => ({
                                id: s.id,
                                title: s.attributes?.title || "Training",
                                date: s.attributes?.date || s.attributes?.startDate || "",
                                location: s.attributes?.location || "—",
                                teamName: team.attributes?.name || "Team",
                            }))
                        } catch {
                            return []
                        }
                    })
                )
                const merged = (all.flat() as Training[]).sort(
                    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
                )
                setTrainings(merged.slice(0, 8))
            })
            .catch(() => {})
            .finally(() => setIsLoading(false))
    }, [organizationId])

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
                Loading…
            </div>
        )
    }

    if (trainings.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center h-32 gap-2 text-muted-foreground">
                <CalendarDays className="h-8 w-8 opacity-30" />
                <p className="text-sm">No upcoming trainings</p>
            </div>
        )
    }

    return (
        <ScrollArea className="h-56">
            <div className="space-y-1 pr-2">
                {trainings.map((t) => {
                    let dateLabel = "—"
                    let dayLabel = "—"
                    let timeLabel = ""
                    try {
                        const d = parseISO(t.date)
                        dateLabel = format(d, "MMM")
                        dayLabel = format(d, "dd")
                        timeLabel = format(d, "HH:mm")
                    } catch {}

                    return (
                        <div
                            key={t.id}
                            className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-muted/50 transition-colors"
                        >
                            <div className="flex flex-col items-center justify-center w-10 h-10 rounded-lg bg-primary/10 shrink-0">
                                <span className="text-[9px] font-bold text-primary uppercase leading-none">{dateLabel}</span>
                                <span className="text-sm font-bold text-primary leading-none">{dayLabel}</span>
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium leading-none truncate">{t.title}</p>
                                <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                    <MapPin className="h-3 w-3 shrink-0" />
                                    <span className="truncate">{t.location}</span>
                                </p>
                                <Badge variant="outline" className="text-[10px] h-4 px-1 mt-1">
                                    {t.teamName}
                                </Badge>
                            </div>
                            {timeLabel && (
                                <span className="text-xs text-muted-foreground shrink-0">{timeLabel}</span>
                            )}
                        </div>
                    )
                })}
            </div>
        </ScrollArea>
    )
}
