"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Shield } from "lucide-react"

const mockMatches = [
    {
        id: "1",
        homeTeam: "U17 Eagles",
        awayTeam: "City FC Youth",
        date: "2026-07-12",
        time: "15:00",
        venue: "Main Pitch",
        status: "upcoming",
        competition: "Youth League",
    },
    {
        id: "2",
        homeTeam: "U15 Lions",
        awayTeam: "Riverside Juniors",
        date: "2026-07-08",
        time: "10:00",
        venue: "Training Ground",
        status: "upcoming",
        competition: "Friendly",
    },
    {
        id: "3",
        homeTeam: "U17 Eagles",
        awayTeam: "North Stars",
        date: "2026-06-28",
        time: "14:00",
        venue: "Main Pitch",
        status: "completed",
        result: "3 – 1",
        competition: "Youth League",
    },
    {
        id: "4",
        homeTeam: "U15 Lions",
        awayTeam: "Park Rangers",
        date: "2026-06-21",
        time: "11:00",
        venue: "Away",
        status: "completed",
        result: "1 – 2",
        competition: "Friendly",
    },
]

const statusStyles: Record<string, string> = {
    upcoming:  "border-blue-500/50 text-blue-600 dark:text-blue-400",
    completed: "border-muted text-muted-foreground",
    live:      "border-emerald-500/50 text-emerald-600 dark:text-emerald-400",
}

export default function MatchesPage() {
    const upcoming  = mockMatches.filter((m) => m.status === "upcoming")
    const completed = mockMatches.filter((m) => m.status === "completed")

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Matches</h2>
                    <p className="text-sm text-muted-foreground">Manage fixtures, results and schedules</p>
                </div>
                <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Match
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{upcoming.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Played</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{completed.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Wins</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1</div>
                    </CardContent>
                </Card>
            </div>

            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Upcoming Fixtures</h3>
                {upcoming.map((match) => (
                    <MatchCard key={match.id} match={match} />
                ))}
            </div>

            <div className="space-y-3">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Results</h3>
                {completed.map((match) => (
                    <MatchCard key={match.id} match={match} />
                ))}
            </div>
        </div>
    )
}

function MatchCard({ match }: { match: (typeof mockMatches)[number] }) {
    return (
        <Card>
            <CardContent className="p-4">
                <div className="flex items-center gap-4">
                    <Shield className="h-8 w-8 text-muted-foreground/40 shrink-0" />
                    <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-sm">{match.homeTeam}</span>
                            {match.status === "completed" && match.result ? (
                                <span className="text-sm font-bold px-2 py-0.5 rounded bg-muted">
                                    {match.result}
                                </span>
                            ) : (
                                <span className="text-xs text-muted-foreground">vs</span>
                            )}
                            <span className="font-semibold text-sm">{match.awayTeam}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1 flex-wrap">
                            <span className="text-xs text-muted-foreground">{match.date} · {match.time}</span>
                            <span className="text-xs text-muted-foreground">{match.venue}</span>
                        </div>
                    </div>
                    <div className="flex flex-col items-end gap-1 shrink-0">
                        <Badge variant="outline" className={statusStyles[match.status] + " text-[10px] capitalize"}>
                            {match.status}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground">{match.competition}</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
