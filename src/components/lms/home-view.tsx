"use client";

import { continueCourse, firstOpenLesson, useProgress } from "@/components/lms/progress";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Progress } from "@/components/ui/progress";
import { assignedCourses, cohort, courses, enrollmentFor, workItems } from "@/data/catalog";
import { cn } from "@/utils";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";

const ranges = ["Week", "Month"] as const;

const activity = {
    Week: [
        { label: "Mon", opened: 48, finished: 22 },
        { label: "Tue", opened: 31, finished: 14 },
        { label: "Wed", opened: 44, finished: 26 },
        { label: "Thu", opened: 28, finished: 11 },
        { label: "Fri", opened: 52, finished: 30 },
        { label: "Sat", opened: 18, finished: 9 },
        { label: "Sun", opened: 12, finished: 4 },
    ],
    Month: [
        { label: "W1", opened: 180, finished: 74 },
        { label: "W2", opened: 210, finished: 96 },
        { label: "W3", opened: 164, finished: 88 },
        { label: "W4", opened: 196, finished: 110 },
    ],
};

const assignmentActivity = {
    Week: [
        { label: "Mon", open: 14, done: 9 },
        { label: "Tue", open: 11, done: 6 },
        { label: "Wed", open: 16, done: 12 },
        { label: "Thu", open: 9, done: 7 },
        { label: "Fri", open: 18, done: 13 },
        { label: "Sat", open: 6, done: 4 },
        { label: "Sun", open: 4, done: 2 },
    ],
    Month: [
        { label: "W1", open: 42, done: 28 },
        { label: "W2", open: 51, done: 36 },
        { label: "W3", open: 38, done: 31 },
        { label: "W4", open: 46, done: 34 },
    ],
};

const courseConfig = {
    opened: { label: "Opened", color: "color-mix(in oklab, var(--primary) 35%, white)" },
    finished: { label: "Finished", color: "var(--primary)" },
} satisfies ChartConfig;

const workConfig = {
    open: { label: "Open", color: "color-mix(in oklab, var(--primary) 35%, white)" },
    done: { label: "Done", color: "var(--primary)" },
} satisfies ChartConfig;

export function HomeView() {
    const progress = useProgress();
    const [range, setRange] = useState<(typeof ranges)[number]>("Week");
    const plan = assignedCourses();
    const nextCourse = continueCourse(progress.isComplete);
    const nextLesson = firstOpenLesson(nextCourse, progress.isComplete);
    const courseDone = progress.percent(nextCourse);
    const openWork = workItems().filter((item) => !progress.isComplete(item.course.slug, item.lesson.id));
    const finished = courses.reduce((total, course) => total + progress.completedIn(course), 0);
    const cohortAverage = Math.round(cohort.reduce((total, person) => total + person.progress, 0) / cohort.length);
    const behind = cohort.filter((person) => person.progress < 50).length;

    const stats = [
        { label: "Assigned courses", value: String(plan.length) },
        { label: "Lessons finished", value: String(finished) },
        { label: "Open assignments", value: String(openWork.length) },
        { label: "Cohort average", value: `${cohortAverage}%` },
        { label: "People behind", value: String(behind) },
    ];

    return (
        <div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight">Overview</h1>
                    <p className="mt-2 max-w-2xl text-muted-foreground">
                        Your plan, what the cohort opened this {range === "Week" ? "week" : "month"}, and who needs a look.
                    </p>
                </div>
                <div className="flex w-fit rounded-full border border-border bg-card p-1">
                    {ranges.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setRange(item)}
                            className={cn(
                                "rounded-full px-3 py-1 text-sm",
                                range === item ? "bg-primary text-white" : "text-muted-foreground hover:text-foreground",
                            )}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-border bg-card px-4 py-4">
                        <p className="text-2xl font-semibold tracking-tight">{stat.value}</p>
                        <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                ))}
            </div>

            <section className="mt-4 rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Continue</p>
                        <h2 className="mt-2 text-xl font-semibold">{nextLesson.title}</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {nextCourse.title} · {nextLesson.kind} · {nextLesson.minutes} min
                        </p>
                        <div className="mt-4 max-w-md">
                            <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                                <span>{progress.completedIn(nextCourse)} of {nextCourse.lessons.length} lessons</span>
                                <span>{courseDone}%</span>
                            </div>
                            <Progress value={courseDone} />
                        </div>
                    </div>
                    <Link
                        href={`/dashboard/courses/${nextCourse.slug}/${nextLesson.id}`}
                        className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-white"
                    >
                        Continue
                        <ArrowRight className="size-4" />
                    </Link>
                </div>
            </section>

            <div className="mt-4 grid gap-4 xl:grid-cols-2">
                <section className="rounded-2xl border border-border bg-card p-5">
                    <div className="mb-4">
                        <h2 className="font-semibold">Courses</h2>
                        <p className="text-sm text-muted-foreground">Lessons opened and finished by the cohort.</p>
                    </div>
                    <ChartContainer config={courseConfig} className="aspect-auto h-56 w-full">
                        <BarChart data={activity[range]} barGap={4}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis tickLine={false} axisLine={false} width={32} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Bar dataKey="opened" fill="var(--color-opened)" radius={4} />
                            <Bar dataKey="finished" fill="var(--color-finished)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </section>
                <section className="rounded-2xl border border-border bg-card p-5">
                    <div className="mb-4">
                        <h2 className="font-semibold">Assignments</h2>
                        <p className="text-sm text-muted-foreground">Exercises and checks still open, and the ones marked done.</p>
                    </div>
                    <ChartContainer config={workConfig} className="aspect-auto h-56 w-full">
                        <BarChart data={assignmentActivity[range]} barGap={4}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="label" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis tickLine={false} axisLine={false} width={32} />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <ChartLegend content={<ChartLegendContent />} />
                            <Bar dataKey="open" fill="var(--color-open)" radius={4} />
                            <Bar dataKey="done" fill="var(--color-done)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </section>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
                <section className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="font-semibold">Your courses</h2>
                        <Link href="/dashboard/courses" className="text-sm text-primary hover:underline">
                            Full catalog
                        </Link>
                    </div>
                    <div className="mt-4 hidden grid-cols-[1fr_8rem_5rem] gap-3 px-1 text-xs text-muted-foreground sm:grid">
                        <span>Course</span>
                        <span>Progress</span>
                        <span className="text-right">Due</span>
                    </div>
                    <ul className="divide-y divide-border">
                        {plan.map((course) => {
                            const done = progress.percent(course);
                            const due = enrollmentFor(course.slug)?.due;
                            return (
                                <li key={course.slug}>
                                    <Link
                                        href={`/dashboard/courses/${course.slug}`}
                                        className="grid gap-2 py-3 sm:grid-cols-[1fr_8rem_5rem] sm:items-center sm:gap-3"
                                    >
                                        <span className="min-w-0">
                                            <span className="block truncate font-medium">{course.title}</span>
                                            <span className="text-xs text-muted-foreground">{course.category}</span>
                                        </span>
                                        <span className="flex items-center gap-2">
                                            <Progress value={done} className="h-1.5" />
                                            <span className="w-8 text-xs text-muted-foreground">{done}%</span>
                                        </span>
                                        <span className={cn("text-sm sm:text-right", due === "Friday" ? "font-medium text-primary" : "text-muted-foreground")}>
                                            {done === 100 ? "Done" : due ? due : "Open"}
                                        </span>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                <section className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between gap-3">
                        <h2 className="font-semibold">Cohort progress</h2>
                        <Link href="/dashboard/cohort" className="text-sm text-primary hover:underline">
                            Cohort
                        </Link>
                    </div>
                    <ul className="mt-3 divide-y divide-border">
                        {cohort.map((person) => (
                            <li key={person.name} className="py-3">
                                <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
                                    <span className="min-w-0">
                                        <span className="block truncate font-medium">{person.name}</span>
                                        <span className="text-xs text-muted-foreground">{person.role}</span>
                                    </span>
                                    <span className="text-xs text-muted-foreground">{person.progress}%</span>
                                </div>
                                <Progress value={person.progress} className="h-1.5" />
                            </li>
                        ))}
                    </ul>
                </section>
            </div>
        </div>
    );
}
