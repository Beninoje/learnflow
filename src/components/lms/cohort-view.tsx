"use client";

import { cohort, getCourse } from "@/data/catalog";
import Link from "next/link";

export function CohortView() {
    return (
        <div>
            <h1 className="text-3xl font-semibold tracking-tight">Cohort</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
                A sample of the people in view. Open someone’s course to see the lessons they are working through.
            </p>
            <ul className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {cohort.map((person) => {
                    const course = getCourse(person.courseSlug);
                    if (!course) return null;
                    return (
                        <li key={person.name}>
                            <Link
                                href={`/dashboard/courses/${course.slug}`}
                                className="flex flex-col gap-3 px-4 py-4 hover:bg-foreground/5 sm:flex-row sm:items-center"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="font-medium">{person.name}</p>
                                    <p className="text-sm text-muted-foreground">{person.role} · {course.title}</p>
                                </div>
                                <div className="w-full sm:w-44">
                                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                                        <span>{person.progress >= 70 ? "On track" : person.progress >= 40 ? "In progress" : "Behind"}</span>
                                        <span>{person.progress}%</span>
                                    </div>
                                    <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                                        <div className="h-full rounded-full bg-primary" style={{ width: `${person.progress}%` }} />
                                    </div>
                                </div>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
