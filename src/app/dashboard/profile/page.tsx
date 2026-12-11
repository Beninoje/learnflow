import { ProfileView } from "@/components/lms/profile-view";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Profile · LearnFlow",
};

export default function ProfilePage() {
    return <ProfileView />;
}
