"use client"

import { LogOut, Settings, User, Shield } from "lucide-react"
import { useRouter } from "next/navigation"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useEffect } from "react"
import { useAuth } from "@/context/auth-context"
import { apiFetch } from "@/lib/api"

export function UserNav() {
    const router = useRouter()
    const { user } = useAuth()

    const initials = user?.name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase() || "?"

    const avatarSrc = `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(user?.name || "user")}&backgroundColor=d1fae5`

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.shiftKey && e.key === "P") {
                e.preventDefault()
                router.push("/dashboard/profile")
            }
            if (e.shiftKey && e.key === "S") {
                e.preventDefault()
                if (e.ctrlKey) {
                    router.push("/dashboard/settings")
                } else {
                    router.push("/dashboard/security")
                }
            }
            if (e.ctrlKey && e.shiftKey && e.key === "Q") {
                e.preventDefault()
                handleSignOut()
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        return () => document.removeEventListener("keydown", handleKeyDown)
    }, [router])

    async function handleSignOut() {
        try {
            await apiFetch("/auth/logout", { method: "POST" })
        } catch {
            // proceed to redirect even if the call fails
        }
        router.push("/auth/login")
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={avatarSrc} alt={user?.name || ""} />
                        <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user?.name || "Admin User"}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                            {user?.email || "admin@footballacademy.com"}
                        </p>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem
                        onClick={() => router.push("/dashboard/profile")}
                        className="cursor-pointer"
                    >
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => router.push("/dashboard/settings")}
                        className="cursor-pointer"
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem
                        onClick={() => router.push("/dashboard/security")}
                        className="cursor-pointer"
                    >
                        <Shield className="mr-2 h-4 w-4" />
                        <span>Security</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer" onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Sign Out</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
