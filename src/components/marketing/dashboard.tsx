import Icons from "../global/icons";
import { Bell, BookOpen, ClipboardList, LayoutGrid, Route, Search, Users } from "lucide-react";

const nav = [
    { label: "Home", icon: LayoutGrid, active: true },
    { label: "Courses", icon: BookOpen },
    { label: "Assignments", icon: ClipboardList },
    { label: "Paths", icon: Route },
    { label: "Cohort", icon: Users },
];

const todo = [
    { title: "Your first week checklist", meta: "Exercise · New Hire Onboarding", due: "Dec 18" },
    { title: "Ready to join the team", meta: "Assessment · New Hire Onboarding", due: "Dec 18" },
    { title: "Practice it on a shift", meta: "Exercise · Compliance Essentials", due: "Friday" },
];

const behind = [
    { name: "Jonah Adeyemi", role: "New hire", progress: "40%" },
    { name: "Chris Nguyen", role: "New hire", progress: "20%" },
];

const Dashboard = () => {
    return (
        <div className="dark flex h-full w-full overflow-hidden bg-[#0A0B0F] text-foreground">
            <aside className="hidden w-56 shrink-0 flex-col border-r border-foreground/10 lg:flex">
                <div className="p-4">
                    <Icons.wordmark className="h-5 w-auto text-white" />
                </div>
                <nav className="flex-1 space-y-0.5 px-3">
                    {nav.map((item) => {
                        const Icon = item.icon;
                        return (
                            <div
                                key={item.label}
                                className={item.active
                                    ? "flex items-center gap-3 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-white"
                                    : "flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-foreground/60"}
                            >
                                <Icon className="size-4" />
                                <span>{item.label}</span>
                            </div>
                        );
                    })}
                </nav>
                <div className="m-3 flex items-center gap-2 rounded-lg px-2 py-2">
                    <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-xs font-medium text-white">
                        AC
                    </div>
                    <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-white">Avery Cole</p>
                        <p className="truncate text-xs text-foreground/50">avery@learnflow.app</p>
                    </div>
                </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex h-14 shrink-0 items-center gap-3 border-b border-foreground/10 px-4 lg:px-6">
                    <div className="relative min-w-0 flex-1">
                        <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-foreground/40" />
                        <div className="flex h-9 items-center rounded-lg border border-foreground/10 bg-foreground/5 pl-9 text-sm text-foreground/40">
                            Search courses
                        </div>
                    </div>
                    <div className="relative flex size-9 items-center justify-center rounded-full border border-foreground/10">
                        <Bell className="size-4 text-foreground/70" />
                        <span className="absolute -top-1 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-medium text-white">
                            5
                        </span>
                    </div>
                </header>

                <main className="flex-1 p-4 lg:p-6">
                    <p className="text-xs font-medium text-primary">Your learning plan</p>
                    <h2 className="mt-1 text-xl font-semibold text-white lg:text-2xl">Pick up where you left off</h2>
                    <p className="mt-1 max-w-xl text-sm text-foreground/60">
                        Assigned courses, the work that is due, and the people in the cohort who are behind.
                    </p>

                    <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-foreground/10 bg-foreground/3 p-4 sm:flex-row sm:items-end sm:justify-between">
                        <div className="min-w-0 flex-1">
                            <p className="text-[10px] font-medium tracking-wide text-foreground/50 uppercase">Continue</p>
                            <p className="mt-1 text-base font-semibold text-white">Practice it on a shift</p>
                            <p className="mt-0.5 text-xs text-foreground/50">Compliance Essentials · exercise · 9 min</p>
                            <div className="mt-3 max-w-sm">
                                <div className="mb-1 flex justify-between text-[11px] text-foreground/50">
                                    <span>1 of 3 lessons</span>
                                    <span>33%</span>
                                </div>
                                <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                                    <div className="h-full w-1/3 rounded-full bg-primary" />
                                </div>
                            </div>
                        </div>
                        <div className="inline-flex h-9 items-center rounded-full bg-primary px-4 text-sm font-medium text-white">
                            Continue
                        </div>
                    </div>

                    <div className="mt-4 grid gap-4 lg:grid-cols-2">
                        <div className="rounded-2xl border border-foreground/10 bg-foreground/3 p-4">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-semibold text-white">To do</p>
                                <span className="text-xs text-primary">All assignments</span>
                            </div>
                            <ul className="mt-2 divide-y divide-foreground/10">
                                {todo.map((item) => (
                                    <li key={item.title} className="flex items-start justify-between gap-3 py-2.5">
                                        <span className="min-w-0">
                                            <span className="block truncate text-sm font-medium text-white">{item.title}</span>
                                            <span className="mt-0.5 block text-xs text-foreground/50">{item.meta}</span>
                                        </span>
                                        <span className="shrink-0 text-xs font-medium text-primary">Due {item.due}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-2xl border border-foreground/10 bg-foreground/3 p-4">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-semibold text-white">Needs a look</p>
                                <span className="text-xs text-primary">Cohort</span>
                            </div>
                            <ul className="mt-2 divide-y divide-foreground/10">
                                {behind.map((person) => (
                                    <li key={person.name} className="flex items-center justify-between gap-3 py-2.5">
                                        <span>
                                            <span className="block text-sm font-medium text-white">{person.name}</span>
                                            <span className="mt-0.5 block text-xs text-foreground/50">{person.role}</span>
                                        </span>
                                        <span className="text-sm font-medium text-white">{person.progress}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
