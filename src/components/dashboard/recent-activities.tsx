"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

const activities = [
    {
        id: 1,
        name: "John Smith",
        activity: "Joined U15 training session",
        time: "2 hours ago",
        image: "/avatars/01.png",
        initials: "JS",
    },
    {
        id: 2,
        name: "Michael Johnson",
        activity: "Added a new drill",
        time: "3 hours ago",
        image: "/avatars/02.png",
        initials: "MJ",
    },
    {
        id: 3,
        name: "Emily Davis",
        activity: "Updated performance report",
        time: "5 hours ago",
        image: "/avatars/03.png",
        initials: "ED",
    },
    {
        id: 4,
        name: "Chris Wilson",
        activity: "Created tournament registration",
        time: "6 hours ago",
        image: "/avatars/04.png",
        initials: "CW",
    },
    {
        id: 5,
        name: "Sarah Lee",
        activity: "Added new player",
        time: "8 hours ago",
        image: "/avatars/05.png",
        initials: "SL",
    },
]

export function RecentActivities() {
    return (
        <ScrollArea className="h-[350px] pr-4">
            <div className="space-y-6">
                {activities.map((activity) => (
                    <div key={activity.id} className="flex items-center">
                        <Avatar className="h-9 w-9 border border-muted">
                            <AvatarImage src={activity.image} alt={activity.name} />
                            <AvatarFallback className="bg-muted text-muted-foreground">
                                {activity.initials}
                            </AvatarFallback>
                        </Avatar>
                        <div className="ml-4 space-y-1">
                            <p className="text-sm font-medium leading-none">{activity.name}</p>
                            <p className="text-sm text-muted-foreground">{activity.activity}</p>
                        </div>
                        <div className="ml-auto text-sm text-muted-foreground">
                            {activity.time}
                        </div>
                    </div>
                ))}
            </div>
        </ScrollArea>
    )
}
