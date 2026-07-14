"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Camera, Mail, Phone, MapPin, Building2, Trophy, Calendar } from "lucide-react"
import Link from "next/link"
import { useAuth } from "@/context/auth-context"

export default function ProfilePage() {
    const { user } = useAuth()

    const initials = user?.name
        ?.split(" ")
        .map((n: string) => n[0])
        .join("")
        .toUpperCase() || "?"

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Profile</h2>
                <div className="flex items-center gap-4">
                    <Button asChild>
                        <Link href="/dashboard/profile/edit">Edit Profile</Link>
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-7">
                <Card className="md:col-span-3">
                    <CardHeader>
                        <CardTitle>Profile Information</CardTitle>
                        <CardDescription>
                            Your personal and contact details
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex flex-col items-center gap-4">
                            <div className="relative">
                                <Avatar className="h-24 w-24">
                                    <AvatarImage src={user?.profilePicture || "/avatars/01.png"} alt="Profile" />
                                    <AvatarFallback>{initials}</AvatarFallback>
                                </Avatar>
                                <Button size="icon" variant="outline" className="absolute -right-2 -bottom-2 h-8 w-8 rounded-full">
                                    <Camera className="h-4 w-4" />
                                </Button>
                            </div>
                            <div className="text-center">
                                <h3 className="text-lg font-semibold">{user?.name || "..."}</h3>
                                <p className="text-sm text-muted-foreground">Academy Member</p>
                            </div>
                        </div>
                        <Separator />
                        <div className="space-y-4">
                            <div className="flex items-center gap-2">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <div className="flex-1 space-y-1">
                                    <Label>Email</Label>
                                    <p className="text-sm">{user?.email || "—"}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <div className="flex-1 space-y-1">
                                    <Label>Phone</Label>
                                    <p className="text-sm text-muted-foreground">Not set</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-muted-foreground" />
                                <div className="flex-1 space-y-1">
                                    <Label>Location</Label>
                                    <p className="text-sm text-muted-foreground">Not set</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Building2 className="h-4 w-4 text-muted-foreground" />
                                <div className="flex-1 space-y-1">
                                    <Label>Department</Label>
                                    <p className="text-sm text-muted-foreground">Not set</p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <div className="space-y-6 md:col-span-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>About</CardTitle>
                            <CardDescription>
                                Professional experience and achievements
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-4">
                                <Label>Biography</Label>
                                <p className="text-sm text-muted-foreground">
                                    No biography added yet.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Achievements</CardTitle>
                            <CardDescription>
                                Key accomplishments and certifications
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <Trophy className="h-8 w-8 text-primary" />
                                    <div>
                                        <h4 className="font-semibold">UEFA Pro License</h4>
                                        <p className="text-sm text-muted-foreground">2010</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Trophy className="h-8 w-8 text-primary" />
                                    <div>
                                        <h4 className="font-semibold">Coach of the Year</h4>
                                        <p className="text-sm text-muted-foreground">2015, 2018, 2020</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Calendar className="h-8 w-8 text-primary" />
                                    <div>
                                        <h4 className="font-semibold">15+ Years Academy Experience</h4>
                                        <p className="text-sm text-muted-foreground">2005 - Present</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
