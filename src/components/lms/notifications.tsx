"use client";

import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/utils";
import { Bell } from "lucide-react";
import Link from "next/link";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "learnflow-read-notices";

type Notice = {
    id: string;
    title: string;
    body: string;
    time: string;
    href: string;
};

const notices: Notice[] = [
    {
        id: "maya-welcome",
        title: "Maya Ortiz finished a lesson",
        body: "Welcome and how we work is checked off in New Hire Onboarding.",
        time: "12 min ago",
        href: "/dashboard/courses/new-hire-onboarding",
    },
    {
        id: "compliance-due",
        title: "Compliance is due Friday",
        body: "Part of the cohort still has Compliance Essentials open.",
        time: "1 hour ago",
        href: "/dashboard/courses/compliance-essentials",
    },
    {
        id: "jonah-behind",
        title: "Jonah Adeyemi is behind",
        body: "New Hire Onboarding is at 40%. The rest of his group is further along.",
        time: "3 hours ago",
        href: "/dashboard/cohort",
    },
    {
        id: "elena-note",
        title: "Elena Vasquez left a note",
        body: "A question on the follow-up step in Customer Experience.",
        time: "Yesterday",
        href: "/dashboard/courses/customer-experience",
    },
    {
        id: "samira-check",
        title: "Samira Haddad passed a check",
        body: "Leadership Basics is at 60%, including the manager standard.",
        time: "Yesterday",
        href: "/dashboard/courses/leadership-basics",
    },
    {
        id: "chris-quiet",
        title: "Chris Nguyen has not started",
        body: "Working Across Teams has been assigned for five days.",
        time: "2 days ago",
        href: "/dashboard/cohort",
    },
];

type NotificationsContextValue = {
    notices: Notice[];
    unread: number;
    isRead: (id: string) => boolean;
    markRead: (id: string) => void;
    markAllRead: () => void;
};

const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export function NotificationsProvider({ children }: { children: React.ReactNode }) {
    const [read, setRead] = useState<string[]>([]);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
            if (Array.isArray(stored)) {
                setRead(stored.filter((id) => typeof id === "string"));
            }
        } catch {
            setRead([]);
        }
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(read));
    }, [read, ready]);

    const value = useMemo<NotificationsContextValue>(() => ({
        notices,
        unread: notices.filter((notice) => !read.includes(notice.id)).length,
        isRead: (id) => read.includes(id),
        markRead: (id) => {
            setRead((current) => (current.includes(id) ? current : [...current, id]));
        },
        markAllRead: () => setRead(notices.map((notice) => notice.id)),
    }), [read]);

    return (
        <NotificationsContext.Provider value={value}>
            {children}
        </NotificationsContext.Provider>
    );
}

export function useNotifications() {
    const value = useContext(NotificationsContext);
    if (!value) {
        throw new Error("useNotifications must be used inside NotificationsProvider");
    }
    return value;
}

function NoticeList({ onOpen }: { onOpen?: () => void }) {
    const { notices: items, isRead, markRead } = useNotifications();

    return (
        <ul>
            {items.map((notice) => {
                const read = isRead(notice.id);
                return (
                    <li key={notice.id} className="border-b border-border last:border-b-0">
                        <Link
                            href={notice.href}
                            onClick={() => {
                                markRead(notice.id);
                                onOpen?.();
                            }}
                            className={cn(
                                "flex gap-3 px-4 py-3 text-left hover:bg-accent",
                                read && "opacity-70",
                            )}
                        >
                            <span
                                className={cn(
                                    "mt-1.5 size-2 shrink-0 rounded-full",
                                    read ? "bg-transparent" : "bg-primary",
                                )}
                                aria-hidden
                            />
                            <span className="min-w-0">
                                <span className="block text-sm font-medium">{notice.title}</span>
                                <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">{notice.body}</span>
                                <span className="mt-1 block text-xs text-muted-foreground">{notice.time}</span>
                            </span>
                        </Link>
                    </li>
                );
            })}
        </ul>
    );
}

export function NotificationBell() {
    const { unread, markAllRead } = useNotifications();
    const [open, setOpen] = useState(false);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    type="button"
                    variant="outline"
                    size="icon-sm"
                    className="overflow-visible"
                    aria-label={unread > 0 ? `${unread} unread notifications` : "Notifications"}
                >
                    <Bell />
                    {unread > 0 && (
                        <span className="pointer-events-none absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-white">
                            {unread}
                        </span>
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-[min(24rem,calc(100vw-2rem))] p-0">
                <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
                    <p className="text-sm font-medium">Notifications</p>
                    {unread > 0 && (
                        <button
                            type="button"
                            onClick={markAllRead}
                            className="text-xs font-medium text-primary hover:underline"
                        >
                            Mark all read
                        </button>
                    )}
                </div>
                <div className="max-h-80 overflow-y-auto">
                    <NoticeList onOpen={() => setOpen(false)} />
                </div>
                <div className="border-t border-border px-4 py-2.5">
                    <Link
                        href="/dashboard/notifications"
                        onClick={() => setOpen(false)}
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        View all
                    </Link>
                </div>
            </PopoverContent>
        </Popover>
    );
}

export function NotificationsView() {
    const { unread, markAllRead } = useNotifications();

    return (
        <div className="max-w-2xl">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight">Notifications</h1>
                    <p className="mt-2 text-muted-foreground">
                        {unread === 0 ? "You are caught up." : `${unread} unread from the cohort.`}
                    </p>
                </div>
                {unread > 0 && (
                    <button
                        type="button"
                        onClick={markAllRead}
                        className="text-sm font-medium text-primary hover:underline"
                    >
                        Mark all read
                    </button>
                )}
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-border bg-card">
                <NoticeList />
            </div>
        </div>
    );
}
