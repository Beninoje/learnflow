import { CohortView } from "@/components/lms/cohort-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Cohort · LearnFlow",
};

export default function CohortPage() {
    return <CohortView />;
}