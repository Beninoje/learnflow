import { ProgressProvider } from "@/components/lms/progress";
import { Shell } from "@/components/lms/shell";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    return (
        <ProgressProvider>
            <Shell>{children}</Shell>
        </ProgressProvider>
    );
}
