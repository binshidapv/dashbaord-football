"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Plus, Speaker } from "lucide-react"

const mockBulletins = [
    { id: "1", title: "Summer Training Schedule Update",   body: "Training times have been updated for July. Please check the calendar for the new schedule.",   date: "2026-07-05", audience: "All",     pinned: true  },
    { id: "2", title: "U17 Tournament Registration Open",  body: "Registration for the regional U17 tournament is now open. Deadline is 15th July.",               date: "2026-07-03", audience: "U17",     pinned: false },
    { id: "3", title: "Fee Payment Reminder",              body: "Monthly fees for July are due. Please ensure payment is made before 10th July to avoid late fees.", date: "2026-07-01", audience: "Parents", pinned: false },
    { id: "4", title: "New Coaching Staff Member",         body: "We're pleased to welcome Coach David Mensah to our technical staff starting this month.",          date: "2026-06-28", audience: "All",     pinned: false },
]

export default function BulletinsPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Bulletins</h2>
                    <p className="text-sm text-muted-foreground">Announcements and notices for members</p>
                </div>
                <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    New Bulletin
                </Button>
            </div>

            <div className="space-y-3">
                {mockBulletins.map(b => (
                    <Card key={b.id} className={b.pinned ? "border-green-500/30" : ""}>
                        <CardContent className="p-4">
                            <div className="flex items-start gap-3">
                                <div className={`flex h-9 w-9 items-center justify-center rounded-lg shrink-0 ${b.pinned ? "bg-green-50" : "bg-muted"}`}>
                                    <Speaker className={`h-4 w-4 ${b.pinned ? "text-green-600" : "text-muted-foreground"}`} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap">
                                        <p className="font-semibold text-sm">{b.title}</p>
                                        {b.pinned && <Badge className="text-[10px] h-4 bg-green-600">Pinned</Badge>}
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{b.body}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="outline" className="text-[10px]">{b.audience}</Badge>
                                        <span className="text-[10px] text-muted-foreground">{b.date}</span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    )
}
