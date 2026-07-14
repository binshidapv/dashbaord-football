"use client"

import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Calendar, Trophy, Users } from "lucide-react"
import { useState } from "react"

const notifications = [
    {
        title: "Training Notifications",
        description: "Training schedule changes and reminders",
        icon: Calendar,
        options: [
            { label: "Schedule changes", value: "changes" },
            { label: "Training reminders", value: "reminders" },
            { label: "Performance reports", value: "reports" },
        ]
    },
    {
        title: "Tournament Notifications",
        description: "Tournament dates and results",
        icon: Trophy,
        options: [
            { label: "Tournament announcements", value: "announcements" },
            { label: "Match results", value: "results" },
            { label: "Live score notifications", value: "live" },
        ]
    },
    {
        title: "Team Notifications",
        description: "Team changes and announcements",
        icon: Users,
        options: [
            { label: "Roster changes", value: "roster" },
            { label: "Team announcements", value: "team_announcements" },
            { label: "Performance updates", value: "performance" },
        ]
    },
]

const channels = [
    {
        title: "In-App Notifications",
        description: "Notifications are displayed within the app",
        defaultChecked: true,
    },
    {
        title: "Email Notifications",
        description: "Notifications are sent to your email address",
        defaultChecked: false,
    },
]

export function NotificationSettings() {
    const [enabledCategories, setEnabledCategories] = useState<{ [key: string]: boolean }>({
        "Training Notifications": true,
        "Tournament Notifications": true,
        "Team Notifications": true,
    })

    const [enabledOptions, setEnabledOptions] = useState<{ [key: string]: { [key: string]: boolean } }>({
        "Training Notifications": {
            changes: true,
            reminders: true,
            reports: true,
        },
        "Tournament Notifications": {
            upcoming: true,
            results: true,
            changes: true,
        },
        "Team Notifications": {
            updates: true,
            meetings: true,
            reports: true,
        },
    })

    const handleMainToggle = (category: string, enabled: boolean) => {
        setEnabledCategories(prev => ({ ...prev, [category]: enabled }))

        const categoryOptions = notifications.find(n => n.title === category)?.options || []
        const updatedOptions = { ...enabledOptions }
        updatedOptions[category] = {}

        categoryOptions.forEach(option => {
            updatedOptions[category][option.value] = enabled
        })

        setEnabledOptions(prev => ({ ...prev, ...updatedOptions }))
    }

    const handleOptionToggle = (category: string, option: string, enabled: boolean) => {
        setEnabledOptions(prev => ({
            ...prev,
            [category]: {
                ...prev[category],
                [option]: enabled
            }
        }))

        const updatedOptions = {
            ...enabledOptions[category],
            [option]: enabled
        }

        const allDisabled = Object.values(updatedOptions).every(value => !value)
        if (allDisabled) {
            setEnabledCategories(prev => ({ ...prev, [category]: false }))
        } else {
            setEnabledCategories(prev => ({ ...prev, [category]: true }))
        }
    }

    return (
        <div className="space-y-6">
            {notifications.map((notification) => {
                const Icon = notification.icon
                return (
                    <Card key={notification.title}>
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-4">
                                        <Icon className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <Label>{notification.title}</Label>
                                            <p className="text-sm text-muted-foreground">
                                                {notification.description}
                                            </p>
                                        </div>
                                    </div>
                                    <Switch
                                        checked={enabledCategories[notification.title]}
                                        onCheckedChange={(enabled) => handleMainToggle(notification.title, enabled)}
                                    />
                                </div>
                                <Separator />
                                <div className="grid gap-4">
                                    {notification.options.map((option) => (
                                        <div key={option.value} className="flex items-center justify-between">
                                            <Label className="flex-1">{option.label}</Label>
                                            <Switch
                                                checked={enabledOptions[notification.title]?.[option.value] || false}
                                                onCheckedChange={(enabled) => handleOptionToggle(notification.title, option.value, enabled)}
                                                disabled={!enabledCategories[notification.title]}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )
            })}

            <Card>
                <CardContent className="p-6">
                    <Label className="text-base mb-4 block">Notification Channels</Label>
                    <div className="space-y-4">
                        {channels.map((channel) => (
                            <div key={channel.title} className="flex items-center justify-between">
                                <div>
                                    <Label className="text-sm">{channel.title}</Label>
                                    <p className="text-sm text-muted-foreground">{channel.description}</p>
                                </div>
                                <Switch defaultChecked={channel.defaultChecked} />
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end">
                <Button>Save Changes</Button>
            </div>
        </div>
    )
}
