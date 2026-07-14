"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Calendar, Trophy, Bell, MessageSquare, CheckCircle2 } from "lucide-react"
import { useState } from "react"

const initialNotifications = [
    {
        id: 1,
        title: "New Training Schedule",
        description: "A new training schedule has been added for the U15 team. Click to view the details.",
        time: "5 minutes ago",
        type: "training",
        unread: true,
        icon: Calendar,
    },
    {
        id: 2,
        title: "Performance Report Updated",
        description: "John Smith's performance report has been updated. Click to review the latest evaluation.",
        time: "1 hour ago",
        type: "performance",
        unread: true,
        icon: CheckCircle2,
    },
    {
        id: 3,
        title: "Upcoming Tournament",
        description: "The U17 tournament starts tomorrow. View the tournament schedule and details.",
        time: "3 hours ago",
        type: "tournament",
        unread: false,
        icon: Trophy,
    },
    {
        id: 4,
        title: "New Message",
        description: "You have a new message about the parent meeting. Click to read.",
        time: "5 hours ago",
        type: "message",
        unread: false,
        icon: MessageSquare,
    },
    {
        id: 5,
        title: "System Update",
        description: "New features have been added. Click to review the changes.",
        time: "1 day ago",
        type: "system",
        unread: false,
        icon: Bell,
    },
]

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState(initialNotifications)

    const handleMarkAllAsRead = () => {
        setNotifications(notifications.map(notification => ({
            ...notification,
            unread: false
        })))
    }

    const handleClearNotifications = () => {
        setNotifications([])
    }

    const handleMarkAsRead = (id: number) => {
        setNotifications(notifications.map(notification =>
            notification.id === id ? { ...notification, unread: false } : notification
        ))
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
                    <p className="text-muted-foreground">
                        Manage all your notifications here
                    </p>
                </div>
                <div className="flex items-center gap-4">
                    <Button variant="outline" onClick={handleMarkAllAsRead}>
                        Mark All as Read
                    </Button>
                    <Button variant="outline" onClick={handleClearNotifications}>
                        Clear Notifications
                    </Button>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Recent Notifications</CardTitle>
                    <CardDescription>
                        Your notifications from the last 30 days
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[600px] pr-4">
                        <div className="space-y-4">
                            {notifications.map((notification) => {
                                const Icon = notification.icon
                                return (
                                    <div
                                        key={notification.id}
                                        className="flex items-start gap-4 rounded-lg border p-4 transition-colors hover:bg-muted/50"
                                    >
                                        <div className="rounded-full bg-primary/10 p-2">
                                            <Icon className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-medium leading-none">
                                                    {notification.title}
                                                </p>
                                                {notification.unread && (
                                                    <Badge variant="default" className="h-5">New</Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">
                                                {notification.description}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {notification.time}
                                            </p>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => handleMarkAsRead(notification.id)}
                                            disabled={!notification.unread}
                                        >
                                            <CheckCircle2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                )
                            })}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    )
}
