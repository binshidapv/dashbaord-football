"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { PlusCircle } from "lucide-react"
import { columns, Team } from "./columns"
import { DataTable } from "@/components/datatable/data-table"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"

export default function TeamsPage() {
    const router = useRouter()
    const { organizationId } = useAuth()
    const [teams, setTeams] = useState<Team[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!organizationId) return
        apiFetch(`/organization/${organizationId}/team`)
            .then((data) => {
                const teamList = data?.data || []
                setTeams(
                    teamList.map((t: any) => ({
                        id: t.id,
                        name: t.attributes?.name || "—",
                        category: t.attributes?.category || t.attributes?.description || "—",
                        coach: t.attributes?.coach || "—",
                        players: t.attributes?.players || [],
                        status: t.attributes?.isActive === false ? "inactive" : "active",
                    }))
                )
            })
            .catch(() => setTeams([]))
            .finally(() => setIsLoading(false))
    }, [organizationId])

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Teams</h1>
                <Button onClick={() => router.push("/dashboard/teams/new")}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Team
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Teams</CardTitle>
                    <CardDescription>
                        {isLoading ? "Loading teams..." : `${teams.length} team(s) in the academy.`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable
                        columns={columns}
                        data={teams}
                        searchableColumns={[{ id: "name", title: "Team Name" }]}
                        filterableColumns={[
                            {
                                id: "status",
                                title: "Status",
                                options: [
                                    { label: "Active", value: "active" },
                                    { label: "Inactive", value: "inactive" },
                                ],
                            },
                        ]}
                    />
                </CardContent>
            </Card>
        </div>
    )
}
