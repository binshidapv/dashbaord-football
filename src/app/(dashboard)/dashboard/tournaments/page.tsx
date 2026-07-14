"use client"

import { Button } from "@/components/ui/button"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { PlusCircle } from "lucide-react"
import { columns, Tournament } from "./columns"
import { DataTable } from "@/components/datatable/data-table"
import { useRouter } from "next/navigation"

const tournaments: Tournament[] = [
    {
        id: "1",
        name: "U15 Summer Tournament",
        startDate: "2024-06-01",
        endDate: "2024-06-15",
        location: "London",
        teams: ["U15 Team", "U17 Team"],
        status: "active",
    },
    {
        id: "2",
        name: "U17 Winter Tournament",
        startDate: "2024-12-01",
        endDate: "2024-12-15",
        location: "Manchester",
        teams: ["U15 Team", "U17 Team", "U19 Team"],
        status: "inactive",
    },
    {
        id: "3",
        name: "U19 Spring Tournament",
        startDate: "2024-03-01",
        endDate: "2024-03-15",
        location: "Birmingham",
        teams: ["U17 Team", "U19 Team"],
        status: "completed",
    },
]

export default function TournamentsPage() {
    const router = useRouter()

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Tournaments</h1>
                <Button onClick={() => router.push("/dashboard/tournaments/new")}>
                    <PlusCircle className="mr-2 h-4 w-4" />
                    New Tournament
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Tournaments</CardTitle>
                    <CardDescription>
                        A list of all tournaments in the academy.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable
                        columns={columns}
                        data={tournaments}
                        searchableColumns={[
                            {
                                id: "name",
                                title: "Tournament Name"
                            }
                        ]}
                        filterableColumns={[
                            {
                                id: "status",
                                title: "Status",
                                options: [
                                    {
                                        label: "Active",
                                        value: "active",
                                    },
                                    {
                                        label: "Inactive",
                                        value: "inactive",
                                    },
                                    {
                                        label: "Completed",
                                        value: "completed",
                                    },
                                ],
                            },
                        ]}
                    />
                </CardContent>
            </Card>
        </div>
    )
}
