import { NotificationsView } from "@/components/lms/notifications";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Notifications · LearnFlow",
};

export default function NotificationsPage() {
    return <NotificationsView />;
}
