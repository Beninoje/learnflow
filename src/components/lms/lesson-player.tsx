"use client";

import { useProgress } from "@/components/lms/progress";
import { Progress } from "@/components/ui/progress";
import { type Course, type Lesson } from "@/data/catalog";
import { cn } from "@/utils";
import { Check } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function LessonPlayer({
    course,
    lesson,
    index,
}: {
    course: Course;
    lesson: Lesson;
    index: number;
}) {
    const { isComplete, completeLesson, percent, completedIn, responseFor, saveResponse } = useProgress();
    const complete = isComplete(course.slug, lesson.id);
    const previous = course.lessons[index - 1];
    const next = course.lessons[index + 1];
    const saved = responseFor(course.slug, lesson.id);
    const [answers, setAnswers] = useState<Record<number, number>>({});
    const [checked, setChecked] = useState(false);
    const [draft, setDraft] = useState("");

    useEffect(() => {
        setAnswers({});
        setChecked(false);
        setDraft(saved);
    }, [course.slug, lesson.id, saved]);

    const questions = lesson.questions ?? [];
    const allAnswered = questions.every((_, questionIndex) => answers[questionIndex] !== undefined);
    const allCorrect = questions.every((question, questionIndex) => answers[questionIndex] === question.answer);

    const responseReady = draft.trim().length >= 20;

    const finish = () => {
        if (lesson.kind === "exercise") saveResponse(course.slug, lesson.id, draft.trim());
        const finishingCourse = course.lessons.filter((item) => !isComplete(course.slug, item.id)).length === 1;
        completeLesson(course.slug, lesson.id);
        toast.success(finishingCourse ? `${course.title} is complete.` : "Saved. The next lesson is open.");
    };

    return (
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
            <aside className="lg:sticky lg:top-0 lg:self-start">
                <Link href={`/dashboard/courses/${course.slug}`} className="text-sm text-muted-foreground hover:text-foreground">
                    {course.title}
                </Link>
                <ol className="mt-4 space-y-1">
                    {course.lessons.map((item, itemIndex) => {
                        const itemDone = isComplete(course.slug, item.id);
                        const current = item.id === lesson.id;
                        return (
                            <li key={item.id}>
                                <Link
                                    href={`/dashboard/courses/${course.slug}/${item.id}`}
                                    className={cn(
                                        "flex items-center gap-2 rounded-lg px-2 py-2 text-sm",
                                        current ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground",
                                    )}
                                    aria-current={current ? "page" : undefined}
                                >
                                    <span className={cn(
                                        "flex size-5 shrink-0 items-center justify-center rounded-full text-[10px]",
                                        itemDone ? "bg-primary text-white" : "bg-foreground/10",
                                    )}>
                                        {itemDone ? <Check className="size-3" /> : itemIndex + 1}
                                    </span>
                                    <span className="truncate">{item.title}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ol>
            </aside>

            <article>
                <div className="mb-6 max-w-md">
                    <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
                        <span>{completedIn(course)} of {course.lessons.length} in this course</span>
                        <span>{percent(course)}%</span>
                    </div>
                    <Progress value={percent(course)} />
                </div>
                <p className="text-sm font-medium capitalize text-primary">{lesson.kind} · {lesson.minutes} min</p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight">{lesson.title}</h1>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground/90">
                    {lesson.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}
                </div>

                {lesson.kind === "exercise" && (
                    <div className="mt-8 rounded-2xl border border-border bg-card p-4">
                        <label htmlFor="lesson-response" className="text-sm font-medium">Your response</label>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Write how you would do this on the job. It is saved with your progress in this browser.
                        </p>
                        <textarea
                            id="lesson-response"
                            value={draft}
                            onChange={(event) => setDraft(event.target.value)}
                            rows={5}
                            placeholder="A few sentences is enough."
                            className="mt-3 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
                        />
                        {!complete && !responseReady && (
                            <p className="mt-2 text-xs text-muted-foreground">Add a short response before marking this done.</p>
                        )}
                    </div>
                )}

                {lesson.kind === "assessment" && (
                    <div className="mt-8 space-y-6">
                        {questions.map((question, questionIndex) => (
                            <fieldset key={question.prompt} className="rounded-2xl border border-border bg-card p-4">
                                <legend className="px-1 text-sm font-medium">{question.prompt}</legend>
                                <div className="mt-3 space-y-2">
                                    {question.choices.map((choice, choiceIndex) => {
                                        const selected = answers[questionIndex] === choiceIndex;
                                        const show = checked && selected;
                                        const correct = choiceIndex === question.answer;
                                        return (
                                            <label
                                                key={choice}
                                                className={cn(
                                                    "flex cursor-pointer items-start gap-3 rounded-xl border px-3 py-3 text-sm",
                                                    selected ? "border-primary" : "border-border",
                                                    show && correct && "border-emerald-500 bg-emerald-500/10",
                                                    show && !correct && "border-destructive bg-destructive/10",
                                                )}
                                            >
                                                <input
                                                    type="radio"
                                                    name={`q-${questionIndex}`}
                                                    className="mt-1"
                                                    checked={selected}
                                                    onChange={() => {
                                                        setAnswers((current) => ({ ...current, [questionIndex]: choiceIndex }));
                                                        setChecked(false);
                                                    }}
                                                />
                                                <span>{choice}</span>
                                            </label>
                                        );
                                    })}
                                </div>
                            </fieldset>
                        ))}
                        {!checked ? (
                            <button
                                type="button"
                                disabled={!allAnswered}
                                onClick={() => setChecked(true)}
                                className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
                            >
                                Check answers
                            </button>
                        ) : allCorrect ? (
                            <p className="text-sm text-emerald-600 dark:text-emerald-400">Those answers match the lesson.</p>
                        ) : (
                            <p className="text-sm text-destructive">One or more answers don’t match the lesson. Adjust them and check again.</p>
                        )}
                    </div>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-3">
                    {complete ? (
                        <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                            <Check className="size-4" />
                            Completed
                        </span>
                    ) : (
                        <button
                            type="button"
                            onClick={finish}
                            disabled={(lesson.kind === "assessment" && (!checked || !allCorrect)) || (lesson.kind === "exercise" && !responseReady)}
                            className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-white disabled:opacity-40"
                        >
                            {lesson.kind === "exercise" ? "Mark exercise done" : lesson.kind === "assessment" ? "Mark check complete" : "Mark lesson complete"}
                        </button>
                    )}
                    {previous && (
                        <Link href={`/dashboard/courses/${course.slug}/${previous.id}`} className="text-sm text-muted-foreground hover:text-foreground">
                            Previous
                        </Link>
                    )}
                    {next && (
                        <Link href={`/dashboard/courses/${course.slug}/${next.id}`} className="text-sm text-primary hover:underline">
                            Next lesson
                        </Link>
                    )}
                </div>
            </article>
        </div>
    );
}
