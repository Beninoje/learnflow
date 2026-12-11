"use client";

import { assignedCourses, courses, type Course } from "@/data/catalog";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const STORAGE_KEY = "learnflow-progress";
const RESPONSE_KEY = "learnflow-responses";

type ProgressMap = Record<string, string[]>;
type ResponseMap = Record<string, string>;

function responseKey(slug: string, lessonId: string) {
    return `${slug}:${lessonId}`;
}

type ProgressContextValue = {
    ready: boolean;
    isComplete: (slug: string, lessonId: string) => boolean;
    completeLesson: (slug: string, lessonId: string) => void;
    completedIn: (course: Course) => number;
    percent: (course: Course) => number;
    responseFor: (slug: string, lessonId: string) => string;
    saveResponse: (slug: string, lessonId: string, text: string) => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
    const [progress, setProgress] = useState<ProgressMap>({});
    const [responses, setResponses] = useState<ResponseMap>({});
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const stored = window.localStorage.getItem(STORAGE_KEY);
            if (stored) setProgress(JSON.parse(stored) as ProgressMap);
            const storedResponses = window.localStorage.getItem(RESPONSE_KEY);
            if (storedResponses) setResponses(JSON.parse(storedResponses) as ResponseMap);
        } catch {
            setProgress({});
            setResponses({});
        }
        setReady(true);
    }, []);

    useEffect(() => {
        if (!ready) return;
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    }, [progress, ready]);

    useEffect(() => {
        if (!ready) return;
        window.localStorage.setItem(RESPONSE_KEY, JSON.stringify(responses));
    }, [responses, ready]);

    const value = useMemo<ProgressContextValue>(() => ({
        ready,
        isComplete: (slug, lessonId) => (progress[slug] ?? []).includes(lessonId),
        completeLesson: (slug, lessonId) => {
            setProgress((current) => {
                const done = new Set(current[slug] ?? []);
                done.add(lessonId);
                return { ...current, [slug]: [...done] };
            });
        },
        completedIn: (course) => (progress[course.slug] ?? []).length,
        percent: (course) => {
            const done = (progress[course.slug] ?? []).length;
            if (!course.lessons.length) return 0;
            return Math.round((done / course.lessons.length) * 100);
        },
        responseFor: (slug, lessonId) => responses[responseKey(slug, lessonId)] ?? "",
        saveResponse: (slug, lessonId, text) => {
            setResponses((current) => ({ ...current, [responseKey(slug, lessonId)]: text }));
        },
    }), [progress, ready, responses]);

    return (
        <ProgressContext.Provider value={value}>
            {children}
        </ProgressContext.Provider>
    );
}

export function useProgress() {
    const value = useContext(ProgressContext);
    if (!value) {
        throw new Error("useProgress must be used inside ProgressProvider");
    }
    return value;
}

export function firstOpenLesson(course: Course, isComplete: (slug: string, lessonId: string) => boolean) {
    return course.lessons.find((lesson) => !isComplete(course.slug, lesson.id)) ?? course.lessons[0];
}

export function continueCourse(isComplete: (slug: string, lessonId: string) => boolean) {
    const open = (course: Course) => course.lessons.some((lesson) => !isComplete(course.slug, lesson.id));
    const started = (course: Course) => course.lessons.some((lesson) => isComplete(course.slug, lesson.id));
    const assigned = assignedCourses();
    return assigned.find((course) => started(course) && open(course))
        ?? assigned.find(open)
        ?? courses.find(open)
        ?? courses[0];
}
