"use client"

import { TeamForm } from "@/components/teams/team-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useRouter } from "next/navigation"
import { toast } from "@/components/ui/use-toast"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"

export default function NewTeamPage() {
    const router = useRouter()
    const { organizationId } = useAuth()

    const onSubmit = async (data: Record<string, unknown>) => {
        try {
            await apiFetch(`/organization/${organizationId}/team`, {
                method: "POST",
                body: JSON.stringify({
                    name: data.name,
                    description: data.category || "",
                    emoji: "⚽",
                }),
            })
            toast({
                title: "Success!",
                description: "Team created successfully.",
            })
            router.push("/dashboard/teams")
            router.refresh()
        } catch (error: any) {
            toast({
                title: "Error!",
                description: error.message || "Failed to create team.",
                variant: "destructive",
            })
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">New Team</h1>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Team Details</CardTitle>
                    <CardDescription>
                        Fill in the form to add a new team.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <TeamForm onSubmit={onSubmit} />
                </CardContent>
            </Card>
        </div>
    )
}
