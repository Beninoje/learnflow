"use client";

import Icons from "@/components/global/icons";
import { NavUser } from "@/components/lms/nav-user";
import { NotificationBell, NotificationsProvider } from "@/components/lms/notifications";
import { ThemeToggle } from "@/components/lms/theme-toggle";
import { Separator } from "@/components/ui/separator";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarRail,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import { BookOpen, ClipboardList, LayoutGrid, Route, Users } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

const links = [
    { href: "/dashboard", label: "Home", icon: LayoutGrid, exact: true },
    { href: "/dashboard/courses", label: "Courses", icon: BookOpen },
    { href: "/dashboard/assignments", label: "Assignments", icon: ClipboardList },
    { href: "/dashboard/paths", label: "Paths", icon: Route },
    { href: "/dashboard/cohort", label: "Cohort", icon: Users },
];

export function Shell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const [query, setQuery] = useState("");

    const submitSearch = (event: FormEvent) => {
        event.preventDefault();
        const next = query.trim();
        router.push(next ? `/dashboard/courses?q=${encodeURIComponent(next)}` : "/dashboard/courses");
    };

    return (
        <NotificationsProvider>
        <SidebarProvider className="h-dvh overflow-hidden">
            <Sidebar collapsible="icon">
                <SidebarHeader>
                    <SidebarMenu>
                        <SidebarMenuItem>
                            <SidebarMenuButton size="lg" asChild tooltip="LearnFlow">
                                <Link href="/dashboard">
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-white">
                                        <Icons.icon className="size-5" />
                                    </span>
                                    <span className="grid flex-1 text-left text-sm leading-tight">
                                        <span className="truncate font-semibold">LearnFlow</span>
                                        <span className="truncate text-xs text-muted-foreground">Learning platform</span>
                                    </span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Platform</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {links.map((link) => {
                                    const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);
                                    const Icon = link.icon;
                                    return (
                                        <SidebarMenuItem key={link.href}>
                                            <SidebarMenuButton
                                                asChild
                                                isActive={active}
                                                tooltip={link.label}
                                                className="data-[active=true]:bg-primary! data-[active=true]:text-white! data-[active=true]:hover:bg-primary! data-[active=true]:hover:text-white! data-[active=true]:active:bg-primary! data-[active=true]:active:text-white!"
                                            >
                                                <Link href={link.href}>
                                                    <Icon />
                                                    <span>{link.label}</span>
                                                </Link>
                                            </SidebarMenuButton>
                                        </SidebarMenuItem>
                                    );
                                })}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <NavUser />
                </SidebarFooter>
                <SidebarRail />
            </Sidebar>
            <SidebarInset className="min-h-0 overflow-hidden">
                <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="mr-1 data-[orientation=vertical]:h-4" />
                    <form onSubmit={submitSearch} className="min-w-0 flex-1">
                        <label className="sr-only" htmlFor="course-search">Search courses</label>
                        <input
                            id="course-search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search courses"
                            className="h-9 w-full max-w-md rounded-lg border border-border bg-card px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
                        />
                    </form>
                    <NotificationBell />
                    <ThemeToggle />
                </header>
                <div className="flex-1 overflow-y-auto">
                    <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-6 md:py-8">
                        {children}
                    </div>
                </div>
            </SidebarInset>
        </SidebarProvider>
        </NotificationsProvider>
    );
}
