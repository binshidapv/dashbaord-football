"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Team } from "@/app/(dashboard)/dashboard/teams/columns"
import { useRouter } from "next/navigation"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, X } from "lucide-react"
import { useState } from "react"

const availablePlayers = [
    "Tom Smith",
    "Michael Johnson",
    "Amy Davis",
    "Zoe Wilson",
    "Jake Taylor",
    "Brad Lee",
    "Emma Davis",
]

const formSchema = z.object({
    name: z.string().min(2, {
        message: "Team name must be at least 2 characters.",
    }),
    category: z.string().min(2, {
        message: "Please select a category.",
    }),
    coach: z.string().min(2, {
        message: "Please select a coach.",
    }),
    players: z.array(z.string()).min(1, {
        message: "At least one player must be selected.",
    }),
    status: z.enum(["active", "inactive"], {
        required_error: "Please select a status.",
    }),
})

interface TeamFormProps {
    initialData?: Team
    onSubmit: (data: z.infer<typeof formSchema>) => void
}

export function TeamForm({ initialData, onSubmit }: TeamFormProps) {
    const router = useRouter()
    const [searchQuery, setSearchQuery] = useState("")
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 4

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: initialData?.name ?? "",
            category: initialData?.category ?? "",
            coach: initialData?.coach ?? "",
            players: initialData?.players ?? [],
            status: initialData?.status ?? "active",
        },
    })

    const selectedPlayers = form.watch("players")

    const filteredPlayers = availablePlayers.filter(player =>
        player.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !selectedPlayers.includes(player)
    )

    const totalPages = Math.ceil(filteredPlayers.length / itemsPerPage)
    const currentPlayers = filteredPlayers.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    )

    const handlePlayerSelect = (player: string) => {
        const currentPlayers = form.getValues("players")
        if (!currentPlayers.includes(player)) {
            form.setValue("players", [...currentPlayers, player])
        }
    }

    const handlePlayerRemove = (player: string) => {
        const currentPlayers = form.getValues("players")
        form.setValue("players", currentPlayers.filter(p => p !== player))
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Team Name</FormLabel>
                            <FormControl>
                                <Input placeholder="U15 Team" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="U13">U13</SelectItem>
                                    <SelectItem value="U15">U15</SelectItem>
                                    <SelectItem value="U17">U17</SelectItem>
                                    <SelectItem value="U19">U19</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="coach"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Coach</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a coach" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="James Anderson">James Anderson</SelectItem>
                                    <SelectItem value="Robert Martinez">Robert Martinez</SelectItem>
                                    <SelectItem value="David Thompson">David Thompson</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="players"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Players</FormLabel>
                            <Card className="p-4">
                                <div className="space-y-4">
                                    <div className="flex flex-wrap gap-2">
                                        {field.value.map((player) => (
                                            <Badge
                                                key={player}
                                                variant="default"
                                                className="gap-1 pr-0.5"
                                            >
                                                <span className="text-xs">{player}</span>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-4 w-4 hover:bg-transparent"
                                                    onClick={() => handlePlayerRemove(player)}
                                                >
                                                    <X className="h-3 w-3" />
                                                </Button>
                                            </Badge>
                                        ))}
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Search className="h-4 w-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Search players..."
                                            value={searchQuery}
                                            onChange={(e) => {
                                                setSearchQuery(e.target.value)
                                                setCurrentPage(1)
                                            }}
                                            className="h-8"
                                        />
                                    </div>
                                    <ScrollArea className="h-[120px]">
                                        <div className="space-y-2">
                                            {currentPlayers.map((player) => (
                                                <Button
                                                    key={player}
                                                    variant="ghost"
                                                    className="w-full justify-start font-normal"
                                                    onClick={() => handlePlayerSelect(player)}
                                                >
                                                    {player}
                                                </Button>
                                            ))}
                                        </div>
                                    </ScrollArea>
                                    {totalPages > 1 && (
                                        <div className="flex items-center justify-center gap-2">
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                                disabled={currentPage === 1}
                                            >
                                                Previous
                                            </Button>
                                            <span className="flex items-center">
                                                {currentPage} / {totalPages}
                                            </span>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                                disabled={currentPage === totalPages}
                                            >
                                                Next
                                            </Button>
                                        </div>
                                    )}
                                </div>
                            </Card>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="status"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Status</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a status" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="inactive">Inactive</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="flex justify-end gap-4">
                    <Button type="submit">Save</Button>
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => router.back()}
                    >
                        Cancel
                    </Button>
                </div>
            </form>
        </Form>
    )
}
