import { cn } from "@/utils";
import { LucideProps } from "lucide-react";
import React from 'react';

const Mark = (props: LucideProps) => (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden {...props}>
        <path
            d="M5 18.25h5.2V13.1h5.15V7.95H19"
            stroke="currentColor"
            strokeWidth="3.75"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const Wordmark = ({ className, gradient = false }: { className?: string; gradient?: boolean }) => (
    <span className={cn(
        "inline-flex items-center gap-1.5 font-heading font-semibold tracking-tight leading-none whitespace-nowrap text-[15px] text-current",
        className,
        "h-auto w-auto",
    )}>
        <Mark className="size-4.5 shrink-0 text-primary" aria-hidden />
        <span className={cn(gradient && "bg-linear-to-r from-[#3B82F6] to-[#0066FF] bg-clip-text text-transparent")}>
            LearnFlow
        </span>
    </span>
);

const Icons = {
    icon: Mark,
    wordmark: ({ className }: { className?: string }) => (
        <Wordmark className={className} />
    ),
    wordmarkGradient: ({ className }: { className?: string }) => (
        <Wordmark className={className} gradient />
    ),
    menu: (props: LucideProps) => (
        <svg {...props} width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1H17M1 6H17M1 11H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    ),
};

export default Icons;
