"use client"

import { DotsHorizontalIcon } from "@radix-ui/react-icons"
import { Row } from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Edit, Trash } from "lucide-react"
import { useRouter, usePathname } from "next/navigation"
import { toast } from "@/components/ui/use-toast"
import { apiFetch } from "@/lib/api"
import { useAuth } from "@/context/auth-context"

interface DataTableRowActionsProps<TData> {
    row: Row<TData>
}

export function DataTableRowActions<TData>({
    row,
}: DataTableRowActionsProps<TData>) {
    const router = useRouter()
    const pathname = usePathname()
    const { organizationId } = useAuth()
    const data = row.original as Record<string, unknown>

    const entityType = pathname.split("/").filter(Boolean)[1]

    const getDeleteEndpoint = () => {
        switch (entityType) {
            case "teams":
                return `/organization/${organizationId}/team/${data.id}`
            case "players":
            case "coaches":
            case "parents":
                return `/organization/${organizationId}/members/${data.id}`
            default:
                return null
        }
    }

    const onDelete = async () => {
        const endpoint = getDeleteEndpoint()
        if (!endpoint) {
            toast({ title: "Error!", description: "Delete not supported for this type.", variant: "destructive" })
            return
        }
        try {
            await apiFetch(endpoint, { method: "DELETE" })
            toast({ title: "Success!", description: "Record deleted successfully." })
            router.refresh()
        } catch (error: any) {
            toast({ title: "Error!", description: error.message || "Failed to delete record.", variant: "destructive" })
        }
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="ghost"
                    className="flex h-8 w-8 p-0 data-[state=open]:bg-muted"
                >
                    <DotsHorizontalIcon className="h-4 w-4" />
                    <span className="sr-only">Open menu</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[160px]">
                <DropdownMenuItem onClick={() => router.push(`/dashboard/${entityType}/${data.id}/edit`)}>
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={onDelete} className="text-red-600">
                    <Trash className="mr-2 h-4 w-4" />
                    Delete
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
