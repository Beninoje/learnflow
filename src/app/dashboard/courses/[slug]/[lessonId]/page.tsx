import { LessonPlayer } from "@/components/lms/lesson-player";
import { courses, getLesson } from "@/data/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return courses.flatMap((course) =>
        course.lessons.map((lesson) => ({ slug: course.slug, lessonId: lesson.id })),
    );
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string; lessonId: string }>;
}): Promise<Metadata> {
    const { slug, lessonId } = await params;
    const match = getLesson(slug, lessonId);
    return { title: match ? `${match.lesson.title} · LearnFlow` : "Lesson · LearnFlow" };
}

export default async function LessonPage({
    params,
}: {
    params: Promise<{ slug: string; lessonId: string }>;
}) {
    const { slug, lessonId } = await params;
    const match = getLesson(slug, lessonId);
    if (!match) notFound();
    return <LessonPlayer course={match.course} lesson={match.lesson} index={match.index} />;
}
