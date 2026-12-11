"use client";

import { courseMinutes, type Course } from "@/data/catalog";
import { useProgress } from "@/components/lms/progress";
import Link from "next/link";

export function CourseCard({ course, due }: { course: Course; due?: string }) {
    const { percent } = useProgress();
    const done = percent(course);

    return (
        <Link
            href={`/dashboard/courses/${course.slug}`}
            className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
        >
            <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-medium text-primary">{course.category}</span>
                <span className="text-xs text-muted-foreground">{due ? `Due ${due}` : `${courseMinutes(course)} min`}</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold">{course.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{course.summary}</p>
            <p className="mt-4 text-xs text-muted-foreground">{course.audience} · {course.lessons.length} lessons</p>
            <div className="mt-3">
                <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">{done === 0 ? "Not started" : done === 100 ? "Complete" : "In progress"}</span>
                    <span className="font-medium">{done}%</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${done}%` }} />
                </div>
            </div>
        </Link>
    );
}
