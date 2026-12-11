import { PathsView } from "@/components/lms/paths-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Paths · LearnFlow",
};

export default function PathsPage() {
    return <PathsView />;
}
