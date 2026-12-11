"use client";

import { getCourse, paths } from "@/data/catalog";
import { useProgress } from "@/components/lms/progress";
import { Progress } from "@/components/ui/progress";
import Link from "next/link";

export function PathsView() {
    const { percent } = useProgress();

    return (
        <div>
            <h1 className="text-3xl font-semibold tracking-tight">Paths</h1>
            <p className="mt-2 max-w-2xl text-muted-foreground">
                A path is the set of courses a cohort, a department, or a group of managers follows together.
            </p>
            <div className="mt-8 space-y-6">
                {paths.map((path) => {
                    const pathCourses = path.courseSlugs.map((slug) => getCourse(slug)).filter((course) => course !== undefined);
                    const pathPercent = pathCourses.length
                        ? Math.round(pathCourses.reduce((total, course) => total + percent(course), 0) / pathCourses.length)
                        : 0;
                    return (
                    <section key={path.id} className="rounded-2xl border border-border bg-card p-5">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                            <div>
                                <h2 className="text-xl font-semibold">{path.title}</h2>
                                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{path.summary}</p>
                            </div>
                            <div className="w-full sm:w-40">
                                <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                                    <span>Path</span>
                                    <span>{pathPercent}%</span>
                                </div>
                                <Progress value={pathPercent} />
                            </div>
                        </div>
                        <ol className="mt-4 divide-y divide-border">
                            {path.courseSlugs.map((slug, index) => {
                                const course = getCourse(slug);
                                if (!course) return null;
                                return (
                                    <li key={slug} className="flex items-center justify-between gap-4 py-3">
                                        <div className="min-w-0">
                                            <p className="text-xs text-muted-foreground">Course {index + 1}</p>
                                            <Link href={`/dashboard/courses/${course.slug}`} className="font-medium hover:text-primary">
                                                {course.title}
                                            </Link>
                                        </div>
                                        <span className="shrink-0 text-sm text-muted-foreground">{percent(course)}%</span>
                                    </li>
                                );
                            })}
                        </ol>
                    </section>
                    );
                })}
            </div>
        </div>
    );
}
