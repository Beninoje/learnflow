import { base, heading, handwriting } from "@/constants";
import "@/styles/globals.css";
import { cn, generateMetadata } from "@/utils";
import Providers from "@/components/global/providers";
import LoadingScreen from "@/components/global/loading-screen";

export const metadata = generateMetadata();

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="dark" suppressHydrationWarning>
            <body
                className={cn(
                    "min-h-dvh bg-background text-foreground font-base antialiased overflow-x-hidden",
                    base.variable,
                    heading.variable,
                    handwriting.variable,
                )}
            >
                <Providers>
                    <LoadingScreen />
                    {children}
                </Providers>
            </body>
        </html>
    );
};
