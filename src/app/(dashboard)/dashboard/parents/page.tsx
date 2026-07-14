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
import { Plus } from "lucide-react"
import { columns } from "./columns"
import { DataTable } from "@/components/datatable/data-table"
import { Parent } from "./columns"
import { useRouter } from "next/navigation"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"

export default function ParentsPage() {
    const router = useRouter()
    const { organizationId } = useAuth()
    const [parents, setParents] = useState<Parent[]>([])
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        if (!organizationId) return
        apiFetch(`/organization/${organizationId}/members`)
            .then((data) => {
                const members = data?.data || []
                const parentMembers = members.filter(
                    (m: any) => m.attributes?.role?.name === "PARENT"
                )
                setParents(
                    parentMembers.map((m: any) => ({
                        id: m.id,
                        name: m.attributes?.name || "—",
                        email: m.attributes?.email || "—",
                        phone: m.attributes?.phone || "—",
                        children: m.attributes?.children || [],
                        status: m.attributes?.isActive === false ? "inactive" : "active",
                    }))
                )
            })
            .catch(() => setParents([]))
            .finally(() => setIsLoading(false))
    }, [organizationId])

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Parents</h1>
                <Button onClick={() => router.push("/dashboard/parents/new")}>
                    <Plus className="mr-2 h-4 w-4" />
                    New Parent
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Parents</CardTitle>
                    <CardDescription>
                        {isLoading ? "Loading parents..." : `${parents.length} parent(s) in the academy.`}
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <DataTable
                        columns={columns}
                        data={parents}
                        searchableColumns={[{ id: "name", title: "Name" }]}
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
