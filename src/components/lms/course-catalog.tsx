"use client";

import { CourseCard } from "@/components/lms/course-card";
import { categories, courses, type CourseCategory } from "@/data/catalog";
import { cn } from "@/utils";
import { useEffect, useMemo, useState } from "react";

export function CourseCatalog({ initialQuery = "" }: { initialQuery?: string }) {
    const [query, setQuery] = useState(initialQuery);
    const [category, setCategory] = useState<CourseCategory | "All">("All");

    useEffect(() => {
        setQuery(initialQuery);
    }, [initialQuery]);

    const visible = useMemo(() => {
        const needle = query.trim().toLowerCase();
        return courses.filter((course) => {
            const inCategory = category === "All" || course.category === category;
            const inSearch = !needle || [course.title, course.summary, course.audience, course.category]
                .join(" ")
                .toLowerCase()
                .includes(needle);
            return inCategory && inSearch;
        });
    }, [category, query]);

    return (
        <div>
            <div className="max-w-2xl">
                <h1 className="text-3xl font-semibold tracking-tight">Courses</h1>
                <p className="mt-2 text-muted-foreground">
                    Open a course to see the lessons, exercises, and checks. Your progress stays in this browser.
                </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <input
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Filter by name or team"
                    aria-label="Filter courses"
                    className="h-10 w-full rounded-lg border border-border bg-card px-3 text-sm outline-none placeholder:text-muted-foreground focus:border-primary sm:max-w-xs"
                />
                <div className="flex flex-wrap gap-2">
                    {categories.map((item) => (
                        <button
                            key={item}
                            type="button"
                            onClick={() => setCategory(item)}
                            className={cn(
                                "rounded-full border px-3 py-1 text-sm",
                                category === item
                                    ? "border-primary bg-primary text-white"
                                    : "border-border text-muted-foreground hover:text-foreground",
                            )}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            {visible.length === 0 ? (
                <p className="mt-10 text-sm text-muted-foreground">No courses match that filter.</p>
            ) : (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    {visible.map((course) => (
                        <CourseCard key={course.slug} course={course} />
                    ))}
                </div>
            )}
        </div>
    );
}
