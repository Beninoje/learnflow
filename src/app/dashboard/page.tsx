import { HomeView } from "@/components/lms/home-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Home · LearnFlow",
};

export default function DashboardPage() {
    return <HomeView />;
}
