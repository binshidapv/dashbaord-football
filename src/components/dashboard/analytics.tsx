"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Overview } from "@/components/dashboard/overview"
import { Users, UserPlus, Trophy, Calendar } from "lucide-react"
import { AgeDistribution } from "@/components/analytics/age-distribution"
import { PositionDistribution } from "@/components/analytics/position-distribution"
import { TeamPerformance } from "@/components/analytics/team-performance"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"

export function Analytics() {
    const { organizationId } = useAuth()
    const [orgStats, setOrgStats] = useState<any>(null)
    const [recentTrainings, setRecentTrainings] = useState<any[]>([])

    useEffect(() => {
        if (!organizationId) return

        apiFetch(`/organization/${organizationId}/analytics`)
            .then((data) => setOrgStats(data?.data?.attributes || {}))
            .catch(() => {})

        apiFetch(`/organization/${organizationId}/team`)
            .then(async (teamsData) => {
                const teams = teamsData?.data || []
                const allTrainings = await Promise.all(
                    teams.map((team: any) =>
                        apiFetch(`/organization/${organizationId}/team/${team.id}/training`)
                            .then((d) =>
                                (d?.data || []).map((t: any) => ({
                                    ...t,
                                    teamName: team.attributes?.name,
                                }))
                            )
                            .catch(() => [])
                    )
                )
                const flat = allTrainings.flat()
                flat.sort((a: any, b: any) =>
                    new Date(b.attributes?.startDate).getTime() - new Date(a.attributes?.startDate).getTime()
                )
                setRecentTrainings(flat.slice(0, 5))
            })
            .catch(() => {})
    }, [organizationId])

    const statCards = [
        {
            title: "Total Members",
            value: orgStats ? String(orgStats.totalMembers ?? "—") : "—",
            change: "",
            description: "in the academy",
            icon: Users,
        },
        {
            title: "Total Teams",
            value: orgStats ? String(orgStats.totalTeams ?? "—") : "—",
            change: "",
            description: "active teams",
            icon: UserPlus,
        },
        {
            title: "Tournaments",
            value: "N/A",
            change: "",
            description: "coming in Phase 4",
            icon: Trophy,
        },
        {
            title: "Training Sessions",
            value: orgStats ? String(orgStats.totalTrainings ?? "—") : "—",
            change: "",
            description: "total recorded",
            icon: Calendar,
        },
    ]

    return (
        <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-[400px] grid-cols-2">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="details">Details</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    {statCards.map((stat, index) => (
                        <Card key={index}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {stat.title}
                                </CardTitle>
                                <stat.icon className="h-4 w-4 text-muted-foreground" />
                            </CardHeader>
                            <CardContent>
                                <div className="text-2xl font-bold">{stat.value}</div>
                                <p className="text-xs text-muted-foreground">{stat.description}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                    <Card className="col-span-4">
                        <CardHeader>
                            <CardTitle>Performance Trend</CardTitle>
                            <CardDescription>
                                Performance analysis over the last 6 months
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Overview />
                        </CardContent>
                    </Card>

                    <Card className="col-span-3">
                        <CardHeader>
                            <CardTitle>Age Distribution</CardTitle>
                            <CardDescription>
                                Player distribution by age group
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <AgeDistribution />
                        </CardContent>
                    </Card>
                </div>
            </TabsContent>

            <TabsContent value="details" className="space-y-6">
                <div className="grid gap-4 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Position Distribution</CardTitle>
                            <CardDescription>
                                Player distribution by position
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <PositionDistribution />
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Team Performance</CardTitle>
                            <CardDescription>
                                Latest team performance evaluation
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <TeamPerformance />
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle>Recent Training Sessions</CardTitle>
                        <CardDescription>
                            Latest training sessions across all teams
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Team</TableHead>
                                    <TableHead>Location</TableHead>
                                    <TableHead>Type</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentTrainings.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={5} className="text-center text-muted-foreground">
                                            No training sessions found
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    recentTrainings.map((t: any) => (
                                        <TableRow key={t.id}>
                                            <TableCell>
                                                {t.attributes?.startDate
                                                    ? new Date(t.attributes.startDate).toLocaleDateString()
                                                    : "—"}
                                            </TableCell>
                                            <TableCell>{t.attributes?.title || "—"}</TableCell>
                                            <TableCell>{t.teamName || "—"}</TableCell>
                                            <TableCell>{t.attributes?.location || "—"}</TableCell>
                                            <TableCell>{t.attributes?.trainingType || "—"}</TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
    )
}
