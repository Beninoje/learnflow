export const pricingPlans = [
    {
        id: 1,
        name: "Starter",
        price: {
            monthly: 25,
            yearly: 290
        },
        description: "For a team launching onboarding and a first set of required courses",
        features: [
            { text: "Up to 25 learners", highlighted: false },
            { text: "3 learning paths", highlighted: false },
            { text: "Courses and assignments", highlighted: false },
            { text: "Basic assessments", highlighted: false },
            { text: "Monthly progress reports", highlighted: false },
            { text: "Email support", highlighted: false }
        ],
        cta: {
            text: "Get Starter",
            href: "#"
        },
        popular: false
    },
    {
        id: 2,
        name: "Pro",
        price: {
            monthly: 42,
            yearly: 490
        },
        description: "For organizations training across departments, roles, and cohorts",
        features: [
            { text: "Unlimited learners", highlighted: true },
            { text: "Unlimited learning paths", highlighted: true },
            { text: "Compliance tracking", highlighted: true },
            { text: "Advanced assessments", highlighted: true },
            { text: "Knowledge library", highlighted: true },
            { text: "Priority support", highlighted: true }
        ],
        cta: {
            text: "Get Pro",
            href: "#"
        },
        popular: true,
        badge: "POPULAR",
        yearlyDiscount: "2 months free"
    }
];

export const trustedCompanies = {
    title: "Built for learning teams",
    description: "Invite a cohort, assign one path, and watch progress across departments",
    cta: {
        text: "Book a walkthrough",
        href: "#"
    }
};
