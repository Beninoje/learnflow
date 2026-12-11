import { Metadata } from "next";

export const generateMetadata = ({
    title = `${process.env.NEXT_PUBLIC_APP_NAME ?? "LearnFlow"} | Learning platform`,
    description = `LearnFlow is a learning platform for onboarding, compliance, and the way teams already work.`,
    noIndex = false
}: {
    title?: string;
    description?: string;
    image?: string | null;
    noIndex?: boolean;
} = {}): Metadata => ({
    title,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
});
