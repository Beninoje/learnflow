"use client";

import { currentUser } from "@/components/lms/nav-user";
import { useProgress } from "@/components/lms/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { courses } from "@/data/catalog";
import Link from "next/link";

export function ProfileView() {
    const progress = useProgress();
    const finished = courses.reduce((total, course) => total + progress.completedIn(course), 0);
    const total = courses.reduce((sum, course) => sum + course.lessons.length, 0);
    const started = courses.filter((course) => progress.completedIn(course) > 0);

    return (
        <div className="max-w-2xl">
            <h1 className="text-3xl font-semibold tracking-tight">Profile</h1>
            <p className="mt-2 text-muted-foreground">The account signed in to this demo.</p>

            <section className="mt-8 rounded-2xl border border-border bg-card p-6">
                <div className="flex items-center gap-4">
                    <Avatar className="size-14 rounded-xl">
                        <AvatarFallback className="rounded-xl bg-primary text-lg font-medium text-white">
                            {currentUser.initials}
                        </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                        <h2 className="text-xl font-semibold">{currentUser.name}</h2>
                        <p className="text-sm text-muted-foreground">{currentUser.email}</p>
                    </div>
                </div>
                <dl className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div>
                        <dt className="text-xs text-muted-foreground">Role</dt>
                        <dd className="mt-1 text-sm font-medium">{currentUser.role}</dd>
                    </div>
                    <div>
                        <dt className="text-xs text-muted-foreground">Organization</dt>
                        <dd className="mt-1 text-sm font-medium">LearnFlow demo</dd>
                    </div>
                </dl>
            </section>

            <section className="mt-4 rounded-2xl border border-border bg-card p-6">
                <h2 className="font-semibold">Learning</h2>
                <p className="mt-1 text-sm text-muted-foreground">{finished} of {total} lessons finished in this browser.</p>
                {started.length === 0 ? (
                    <Link href="/dashboard/courses" className="mt-4 inline-block text-sm text-primary hover:underline">
                        Browse courses
                    </Link>
                ) : (
                    <ul className="mt-4 divide-y divide-border">
                        {started.map((course) => (
                            <li key={course.slug} className="flex items-center justify-between gap-4 py-3">
                                <Link href={`/dashboard/courses/${course.slug}`} className="font-medium hover:text-primary">
                                    {course.title}
                                </Link>
                                <span className="text-sm text-muted-foreground">{progress.percent(course)}%</span>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    );
}
