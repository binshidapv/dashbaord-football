"use client"

import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandSeparator,
    CommandShortcut,
} from "@/components/ui/command"
import {
    GraduationCap,
    LayoutDashboard,
    Settings,
    Trophy,
    Users,
    UserPlus,
    Heart,
    Shield,
} from "lucide-react"
import { useRouter } from "next/navigation"
import { DialogTitle } from "@/components/ui/dialog"

interface ShortcutsProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

export function Shortcuts({ open, onOpenChange }: ShortcutsProps) {
    const router = useRouter()

    const runCommand = (command: () => void) => {
        onOpenChange(false)
        command()
    }

    return (
        <CommandDialog open={open} onOpenChange={onOpenChange}>
            <DialogTitle className="sr-only">Shortcuts</DialogTitle>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>
                <CommandGroup heading="Pages" className="px-2">
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        Dashboard
                    </CommandItem>
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/players"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <Users className="mr-2 h-4 w-4" />
                        Players
                    </CommandItem>
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/coaches"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <GraduationCap className="mr-2 h-4 w-4" />
                        Coaches
                    </CommandItem>
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/parents"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <Heart className="mr-2 h-4 w-4" />
                        Parents
                    </CommandItem>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="Team" className="px-2">
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/teams"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <UserPlus className="mr-2 h-4 w-4" />
                        Teams
                    </CommandItem>
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/tournaments"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <Trophy className="mr-2 h-4 w-4" />
                        Tournaments
                    </CommandItem>
                </CommandGroup>
                <CommandSeparator />
                <CommandGroup heading="Settings" className="px-2">
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/settings"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <Settings className="mr-2 h-4 w-4" />
                        Settings
                        <CommandShortcut>⌃⇧S</CommandShortcut>
                    </CommandItem>
                    <CommandItem
                        onSelect={() => runCommand(() => router.push("/dashboard/security"))}
                        className="cursor-pointer aria-selected:bg-muted aria-selected:text-foreground"
                    >
                        <Shield className="mr-2 h-4 w-4" />
                        Security
                        <CommandShortcut>⇧S</CommandShortcut>
                    </CommandItem>
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    )
}
