"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, MapPin, Plus, Users } from "lucide-react"

const mockCentres = [
    { id: "1", name: "Main Ground",     location: "North District",  capacity: 100, teams: 4, status: "active"   },
    { id: "2", name: "Training Annex",  location: "East Campus",     capacity: 60,  teams: 2, status: "active"   },
    { id: "3", name: "Indoor Hall",     location: "City Centre",     capacity: 40,  teams: 1, status: "active"   },
    { id: "4", name: "Summer Grounds",  location: "Riverside Park",  capacity: 80,  teams: 0, status: "inactive" },
]

export default function CentresPage() {
    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Centres</h2>
                    <p className="text-sm text-muted-foreground">Training venues and facilities</p>
                </div>
                <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Centre
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                {mockCentres.map(centre => (
                    <Card key={centre.id}>
                        <CardContent className="p-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 shrink-0">
                                    <Building2 className="h-5 w-5 text-green-600" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="font-semibold">{centre.name}</p>
                                        <Badge
                                            variant="outline"
                                            className={`text-[10px] ${centre.status === "active" ? "border-green-500/50 text-green-600" : "text-muted-foreground"}`}
                                        >
                                            {centre.status}
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                        <MapPin className="h-3 w-3" />{centre.location}
                                    </p>
                                    <div className="flex items-center gap-4 mt-3">
                                        <div className="text-xs">
                                            <span className="font-semibold">{centre.capacity}</span>
                                            <span className="text-muted-foreground ml-1">capacity</span>
                                        </div>
                                        <div className="text-xs flex items-center gap-1">
                                            <Users className="h-3 w-3 text-muted-foreground" />
                                            <span className="font-semibold">{centre.teams}</span>
                                            <span className="text-muted-foreground">teams</span>
                                        </div>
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
