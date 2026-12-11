"use client";

import { firstOpenLesson, useProgress } from "@/components/lms/progress";
import { Progress } from "@/components/ui/progress";
import { courseMinutes, enrollmentFor, type Course } from "@/data/catalog";
import { cn } from "@/utils";
import { Check, ClipboardCheck, FileText, PencilLine } from "lucide-react";
import Link from "next/link";

const kindIcon = {
    lesson: FileText,
    exercise: PencilLine,
    assessment: ClipboardCheck,
};

export function CourseView({ course }: { course: Course }) {
    const { isComplete, percent, completedIn } = useProgress();
    const next = firstOpenLesson(course, isComplete);
    const done = percent(course);
    const enrollment = enrollmentFor(course.slug);

    return (
        <div>
            <Link href="/dashboard/courses" className="text-sm text-muted-foreground hover:text-foreground">
                All courses
            </Link>
            <p className="mt-4 text-sm font-medium text-primary">{course.category}</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">{course.title}</h1>
            <p className="mt-3 max-w-2xl text-muted-foreground">{course.summary}</p>
            <p className="mt-3 text-sm text-muted-foreground">
                {course.audience} · {course.lessons.length} lessons · {courseMinutes(course)} min
                {enrollment?.required ? " · Required" : ""}
                {enrollment?.due ? ` · Due ${enrollment.due}` : ""}
            </p>
            <div className="mt-4 max-w-md">
                <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                    <span>{completedIn(course)} of {course.lessons.length} complete</span>
                    <span>{done}%</span>
                </div>
                <Progress value={done} />
            </div>

            <Link
                href={`/dashboard/courses/${course.slug}/${next.id}`}
                className="mt-6 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-medium text-white"
            >
                {done === 0 ? "Start course" : done === 100 ? "Review course" : `Continue: ${next.title}`}
            </Link>

            <ol className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                {course.lessons.map((lesson, index) => {
                    const complete = isComplete(course.slug, lesson.id);
                    const upNext = !complete && lesson.id === next.id && done < 100;
                    const Icon = kindIcon[lesson.kind];
                    return (
                        <li key={lesson.id}>
                            <Link
                                href={`/dashboard/courses/${course.slug}/${lesson.id}`}
                                className={cn("flex items-start gap-4 px-4 py-4 hover:bg-foreground/5", upNext && "bg-primary/5")}
                            >
                                <span className={cn(
                                    "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full border",
                                    complete ? "border-primary bg-primary text-white" : "border-border text-muted-foreground",
                                )}>
                                    {complete ? <Check className="size-4" /> : <span className="text-xs">{index + 1}</span>}
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="flex items-center gap-2 text-sm font-medium">
                                        <Icon className="size-3.5 text-muted-foreground" />
                                        {lesson.title}
                                    </span>
                                    <span className="mt-1 block text-sm text-muted-foreground">{lesson.summary}</span>
                                    {upNext && <span className="mt-1 block text-xs font-medium text-primary">Up next</span>}
                                </span>
                                <span className="shrink-0 text-xs text-muted-foreground">{lesson.minutes} min</span>
                            </Link>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}
