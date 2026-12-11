"use client";

import { useProgress } from "@/components/lms/progress";
import { workItems } from "@/data/catalog";
import { cn } from "@/utils";
import Link from "next/link";
import { useState } from "react";

const filters = ["To do", "Done", "All"] as const;

export function AssignmentsView() {
    const { isComplete } = useProgress();
    const [filter, setFilter] = useState<(typeof filters)[number]>("To do");
    const items = workItems().filter((item) => {
        const done = isComplete(item.course.slug, item.lesson.id);
        if (filter === "To do") return !done;
        if (filter === "Done") return done;
        return true;
    });

    return (
        <div>
            <h1 className="text-3xl font-semibold tracking-tight">Assignments</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
                Exercises and checks from the courses assigned to you. A lesson stays open until the work is finished.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
                {filters.map((item) => (
                    <button
                        key={item}
                        type="button"
                        onClick={() => setFilter(item)}
                        className={cn(
                            "rounded-full border px-3 py-1 text-sm",
                            filter === item
                                ? "border-primary bg-primary text-white"
                                : "border-border text-muted-foreground hover:text-foreground",
                        )}
                    >
                        {item}
                    </button>
                ))}
            </div>

            {items.length === 0 ? (
                <p className="mt-10 text-sm text-muted-foreground">
                    {filter === "To do" ? "You are caught up on assigned work." : "Nothing in this list yet."}
                </p>
            ) : (
                <ul className="mt-6 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                    {items.map((item) => {
                        const done = isComplete(item.course.slug, item.lesson.id);
                        return (
                            <li key={`${item.course.slug}-${item.lesson.id}`}>
                                <Link
                                    href={`/dashboard/courses/${item.course.slug}/${item.lesson.id}`}
                                    className="flex flex-col gap-2 px-4 py-4 hover:bg-foreground/5 sm:flex-row sm:items-center"
                                >
                                    <span className="min-w-0 flex-1">
                                        <span className="block font-medium">{item.lesson.title}</span>
                                        <span className="mt-0.5 block text-sm capitalize text-muted-foreground">
                                            {item.lesson.kind} · {item.course.title}
                                            {item.required ? " · Required" : ""}
                                        </span>
                                    </span>
                                    <span className="flex items-center gap-3 text-sm">
                                        {item.due && <span className="text-muted-foreground">Due {item.due}</span>}
                                        <span className={done ? "text-primary" : "text-foreground"}>{done ? "Done" : "To do"}</span>
                                    </span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    );
}
