import { AssignmentsView } from "@/components/lms/assignments-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Assignments · LearnFlow",
};

export default function AssignmentsPage() {
    return <AssignmentsView />;
}
