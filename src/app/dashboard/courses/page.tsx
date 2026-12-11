import { CourseCatalog } from "@/components/lms/course-catalog";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Courses · LearnFlow",
};

export default async function CoursesPage({
    searchParams,
}: {
    searchParams: Promise<{ q?: string }>;
}) {
    const { q } = await searchParams;
    return <CourseCatalog initialQuery={q ?? ""} />;
}
