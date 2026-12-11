import { CourseView } from "@/components/lms/course-view";
import { courses, getCourse } from "@/data/catalog";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
    return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const course = getCourse(slug);
    return { title: course ? `${course.title} · LearnFlow` : "Course · LearnFlow" };
}

export default async function CoursePage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const course = getCourse(slug);
    if (!course) notFound();
    return <CourseView course={course} />;
}
