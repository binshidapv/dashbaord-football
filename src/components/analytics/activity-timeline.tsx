"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

const activities = [
    {
        id: 1,
        user: {
            name: "John Smith",
            image: "/avatars/01.png",
            initials: "JS",
        },
        type: "training",
        description: "Completed U15 training session",
        time: "2 hours ago",
        details: "Performance score: 8.5/10",
    },
    {
        id: 2,
        user: {
            name: "Michael Johnson",
            image: "/avatars/02.png",
            initials: "MJ",
        },
        type: "match",
        description: "Scored 2 goals in U17 match",
        time: "5 hours ago",
        details: "Match score: 3-1",
    },
    {
        id: 3,
        user: {
            name: "Emily Davis",
            image: "/avatars/03.png",
            initials: "ED",
        },
        type: "assessment",
        description: "Performance evaluation completed",
        time: "1 day ago",
        details: "Overall assessment: Excellent",
    },
    {
        id: 4,
        user: {
            name: "Chris Wilson",
            image: "/avatars/04.png",
            initials: "CW",
        },
        type: "tournament",
        description: "Reached the final in U19 tournament",
        time: "2 days ago",
        details: "Semi-final score: 2-0",
    },
]

export function ActivityTimeline() {
    return (
        <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-8">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-4">
                        <Avatar className="h-9 w-9 border border-muted">
                            <AvatarImage src={activity.user.image} alt={activity.user.name} />
                            <AvatarFallback>{activity.user.initials}</AvatarFallback>
                        </Avatar>
                        <div className="grid gap-1">
                            <div className="grid gap-1">
                                <div className="font-semibold">{activity.user.name}</div>
                                <div className="text-sm text-muted-foreground">
                                    {activity.description}
                                </div>
                            </div>
                            <div className="text-sm text-muted-foreground">
                                {activity.details}
                            </div>
                            <div className="text-xs text-muted-foreground">
                                {activity.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
}
