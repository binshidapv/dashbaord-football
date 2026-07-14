"use client"

import { useEffect, useState } from "react"
import FullCalendar from "@fullcalendar/react"
import dayGridPlugin from "@fullcalendar/daygrid"
import timeGridPlugin from "@fullcalendar/timegrid"
import interactionPlugin from "@fullcalendar/interaction"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"

interface CalendarEvent {
    id: string
    title: string
    start: string
    end: string
    color?: string
}

export function Calendar() {
    const { organizationId } = useAuth()
    const [events, setEvents] = useState<CalendarEvent[]>([])

    useEffect(() => {
        if (!organizationId) return

        const loadEvents = async () => {
            try {
                const teamsData = await apiFetch(`/organization/${organizationId}/team`)
                const teams = teamsData?.data || []

                const allTrainings = await Promise.all(
                    teams.map((team: any) =>
                        apiFetch(
                            `/organization/${organizationId}/team/${team.id}/training/upcoming`
                        )
                            .then((d) => d?.data || [])
                            .catch(() => [])
                    )
                )

                const calendarEvents: CalendarEvent[] = allTrainings.flat().map((t: any) => ({
                    id: t.id,
                    title: t.attributes?.title || "Training",
                    start: t.attributes?.startDate,
                    end: t.attributes?.endDate,
                    color: t.attributes?.trainingType === "tournament" ? "#10b981" : "#0ea5e9",
                }))

                setEvents(calendarEvents)
            } catch {
                setEvents([])
            }
        }

        loadEvents()
    }, [organizationId])

    return (
        <FullCalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            initialView="timeGridDay"
            headerToolbar={{
                left: "prev,next today",
                center: "title",
                right: "timeGridDay,timeGridWeek,dayGridMonth"
            }}
            events={events}
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={true}
            allDaySlot={false}
            buttonText={{
                today: "Today",
                month: "Month",
                week: "Week",
                day: "Day",
                list: "List"
            }}
            allDayText="All Day"
            moreLinkText="more"
            noEventsText="No training sessions found"
        />
    )
}
