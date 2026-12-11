export type LessonKind = "lesson" | "exercise" | "assessment";

export type Question = {
    prompt: string;
    choices: string[];
    answer: number;
};

export type Lesson = {
    id: string;
    title: string;
    minutes: number;
    kind: LessonKind;
    summary: string;
    body: string[];
    questions?: Question[];
};

export type CourseCategory =
    | "Onboarding"
    | "Compliance"
    | "Leadership"
    | "Customer experience"
    | "Knowledge";

export type Course = {
    slug: string;
    title: string;
    category: CourseCategory;
    audience: string;
    summary: string;
    lessons: Lesson[];
};

export type LearningPath = {
    id: string;
    title: string;
    summary: string;
    courseSlugs: string[];
};

export type CohortMember = {
    name: string;
    role: string;
    courseSlug: string;
    progress: number;
};

export const categories: Array<CourseCategory | "All"> = [
    "All",
    "Onboarding",
    "Compliance",
    "Leadership",
    "Customer experience",
    "Knowledge",
];

export const courses: Course[] = [
    {
        slug: "new-hire-onboarding",
        title: "New Hire Onboarding",
        category: "Onboarding",
        audience: "Cohort of 50",
        summary: "The same first two weeks for every new hire: how the company works, who to ask, and the standard for the role.",
        lessons: [
            {
                id: "welcome",
                title: "Welcome and how we work",
                minutes: 8,
                kind: "lesson",
                summary: "The map of the first two weeks, and the people a new hire should know.",
                body: [
                    "A new cohort should not depend on whichever manager has time that day. This path is the standard version of the first two weeks.",
                    "By the end of week one, a new hire can name their team, the work that team owns, and where to find the process for a handoff.",
                    "Facilitators check the cohort view instead of chasing individual updates. Anyone behind the path gets a conversation, not a different version of the training.",
                ],
            },
            {
                id: "first-week",
                title: "Your first week checklist",
                minutes: 12,
                kind: "exercise",
                summary: "Walk the checklist a manager uses with every new person.",
                body: [
                    "Open the checklist and mark what you would confirm with a new hire on day one, day three, and day five.",
                    "Day one covers access, the team, and the work they will shadow. Day three covers a real task with a partner. Day five covers what they still need before they work alone.",
                    "The point is one checklist. If a manager skips a step, the gap shows up in the path instead of three weeks later.",
                ],
            },
            {
                id: "shadow",
                title: "Shadow the work",
                minutes: 10,
                kind: "lesson",
                summary: "How a new hire watches the real process before they are asked to run it.",
                body: [
                    "Shadowing is a lesson, not an errand. The new hire watches one complete cycle of the work and writes down the handoffs.",
                    "They should be able to say who starts the work, who has to sign off, and where the knowledge usually lives today.",
                    "That note becomes the first item in the team knowledge library, so the next cohort does not start from a blank page.",
                ],
            },
            {
                id: "ready-check",
                title: "Ready to join the team",
                minutes: 6,
                kind: "assessment",
                summary: "A short check before someone is marked ready.",
                body: [
                    "This check is the same for the whole cohort. A pass means the person can follow the standard, not that they have memorized a slide.",
                ],
                questions: [
                    {
                        prompt: "What should happen when a manager skips a step in onboarding?",
                        choices: [
                            "The new hire gets a shorter, personal version",
                            "The gap stays visible on the shared path",
                            "The step is removed for the rest of the cohort",
                        ],
                        answer: 1,
                    },
                    {
                        prompt: "What is the shadowing lesson for?",
                        choices: [
                            "Watching one full cycle and naming the handoffs",
                            "Replacing the manager for the week",
                            "Finishing a slide deck about company history",
                        ],
                        answer: 0,
                    },
                ],
            },
        ],
    },
    {
        slug: "compliance-essentials",
        title: "Compliance Essentials",
        category: "Compliance",
        audience: "All departments",
        summary: "The required standard, written as short lessons people can finish inside the workday.",
        lessons: [
            {
                id: "why-it-matters",
                title: "The standard, in plain language",
                minutes: 7,
                kind: "lesson",
                summary: "What the rule is protecting, and what 'done' looks like on a shift.",
                body: [
                    "Compliance training fails when it lives in a binder. This lesson states the rule in the language of the work.",
                    "Each requirement is tied to a moment: the start of a shift, a handoff, or a record someone else will read later.",
                    "If the rule changes, the lesson changes. People are not asked to remember which email replaced which poster.",
                ],
            },
            {
                id: "on-shift",
                title: "Practice it on a shift",
                minutes: 9,
                kind: "exercise",
                summary: "Apply the standard to one ordinary task.",
                body: [
                    "Pick one task your team does every day. Write the step where the standard has to be visible, not assumed.",
                    "Name the record that proves the step happened, and who looks at that record if something is missed.",
                    "That is the version facilitators assign to a care team or a service team when the due date is this week.",
                ],
            },
            {
                id: "compliance-check",
                title: "Compliance check",
                minutes: 5,
                kind: "assessment",
                summary: "Confirm the person can apply the standard, not just open the lesson.",
                body: [
                    "A pass here is what managers use when they need to know who is cleared.",
                ],
                questions: [
                    {
                        prompt: "Where should a required standard live?",
                        choices: [
                            "In the lesson people open while they do the work",
                            "Only in a yearly workshop",
                            "In a folder the last trainer kept",
                        ],
                        answer: 0,
                    },
                    {
                        prompt: "What counts as done?",
                        choices: [
                            "Opening the lesson",
                            "Applying the step and knowing which record proves it",
                            "Forwarding the policy email",
                        ],
                        answer: 1,
                    },
                ],
            },
        ],
    },
    {
        slug: "customer-experience",
        title: "Customer Experience",
        category: "Customer experience",
        audience: "Service team",
        summary: "The conversations and follow-through the service team is expected to use, including for people who just joined.",
        lessons: [
            {
                id: "the-conversation",
                title: "The conversation we use",
                minutes: 8,
                kind: "lesson",
                summary: "Open, listen, agree the next step, and write it down.",
                body: [
                    "Customer experience training used to be a workshop that left with the trainer. This path stays with the team.",
                    "Every conversation has the same shape: open with the person's goal, listen before offering a fix, agree one next step, and record it where the next person can see it.",
                    "New people get this version. They do not get a different script from whichever teammate is free.",
                ],
            },
            {
                id: "rewrite",
                title: "Rewrite a real reply",
                minutes: 10,
                kind: "exercise",
                summary: "Turn a rushed reply into the standard conversation.",
                body: [
                    "Take a short, rushed reply: 'We'll get back to you.' Rewrite it so the person knows what happens next and when.",
                    "Keep the next step specific. 'A specialist will call before Thursday' is a step. 'Soon' is not.",
                    "Compare your version with the sample in the knowledge library before you mark this done.",
                ],
            },
            {
                id: "cx-check",
                title: "Conversation check",
                minutes: 5,
                kind: "assessment",
                summary: "Check that the standard conversation is the one the team would recognize.",
                body: [
                    "This is the check a service lead uses before someone handles conversations alone.",
                ],
                questions: [
                    {
                        prompt: "What belongs at the end of a customer conversation?",
                        choices: [
                            "A vague promise to follow up",
                            "One agreed next step, written where the next person can see it",
                            "A transfer with no note",
                        ],
                        answer: 1,
                    },
                ],
            },
        ],
    },
    {
        slug: "leadership-basics",
        title: "Leadership Basics",
        category: "Leadership",
        audience: "Management track",
        summary: "How a manager keeps one standard across a team without becoming the only person who knows the work.",
        lessons: [
            {
                id: "one-standard",
                title: "One standard, many people",
                minutes: 9,
                kind: "lesson",
                summary: "Why a manager's job is the path, not a private version of the training.",
                body: [
                    "When every manager trains from memory, departments drift. The leadership path is how the standard stays shared.",
                    "A manager looks at who is behind, who is ready, and which lesson is confusing the whole group. They do not rewrite the course for one person unless the course is wrong.",
                    "If the course is wrong, they send the change back to the people who own the content, so the next cohort gets the fix.",
                ],
            },
            {
                id: "one-on-one",
                title: "A coaching conversation",
                minutes: 8,
                kind: "exercise",
                summary: "Practice the conversation you have when someone is behind on the path.",
                body: [
                    "Someone on your team is three lessons behind the cohort. Write the first three things you would say.",
                    "Start with what the path shows, not with a guess about effort. Ask where the work got in the way. Agree the next lesson and when you will look again.",
                    "The goal is a return to the same path, not a side process only you know about.",
                ],
            },
            {
                id: "lead-check",
                title: "Manager check",
                minutes: 5,
                kind: "assessment",
                summary: "A short check on how managers use the path.",
                body: ["Use this before someone is asked to run a cohort."],
                questions: [
                    {
                        prompt: "A manager disagrees with a lesson. What should they do?",
                        choices: [
                            "Teach their own version and leave the path as it is",
                            "Send the change back so the next cohort gets the fix",
                            "Mark the whole team complete",
                        ],
                        answer: 1,
                    },
                ],
            },
        ],
    },
    {
        slug: "handoff-checklist",
        title: "Handoff Checklist",
        category: "Knowledge",
        audience: "Every team",
        summary: "Capture the handoff that usually lives in one person's head, and make it the lesson the next person follows.",
        lessons: [
            {
                id: "where-it-lives",
                title: "Where the knowledge lives now",
                minutes: 7,
                kind: "lesson",
                summary: "Find the step people only know because they asked the same teammate.",
                body: [
                    "Most process gaps are not missing software. They are steps that were never written down.",
                    "Start with the question people ask every week. That question is a lesson waiting to be captured.",
                    "Write the step the way the person who does it would explain it to someone on their second day.",
                ],
            },
            {
                id: "capture",
                title: "Capture one handoff",
                minutes: 12,
                kind: "exercise",
                summary: "Turn one repeated question into a checklist.",
                body: [
                    "Name the work, who starts it, who receives it, and what 'ready' means before it moves.",
                    "Add the one mistake that causes the work to come back. That mistake belongs in the lesson, not in a warning someone might remember to say.",
                    "When the checklist is clear enough that a new hire could follow it, it is ready for the library.",
                ],
            },
            {
                id: "share",
                title: "Put it where the team can use it",
                minutes: 6,
                kind: "lesson",
                summary: "A captured note only helps if the path points at it.",
                body: [
                    "A document in a folder is not training. Link the checklist from the lesson people already have to finish.",
                    "Tell the team the old way of asking around is closed. The checklist is the version they coach to.",
                    "Review it when the work changes, not on an annual calendar nobody owns.",
                ],
            },
        ],
    },
    {
        slug: "care-team-basics",
        title: "Care Team Basics",
        category: "Compliance",
        audience: "Care team",
        summary: "Short lessons for people learning a care role, placed next to the work of a shift.",
        lessons: [
            {
                id: "the-shift",
                title: "What a shift is responsible for",
                minutes: 8,
                kind: "lesson",
                summary: "The responsibilities a new care-team member is expected to carry.",
                body: [
                    "This path is for people learning the work of a shift, not for a classroom that sits far from the floor.",
                    "Each lesson is short enough to finish between tasks. The assessment is what a lead uses before someone works a step alone.",
                    "The same lessons cover the cohort. Experience on another team does not replace the check.",
                ],
            },
            {
                id: "observe",
                title: "Observe one responsibility",
                minutes: 10,
                kind: "exercise",
                summary: "Watch one responsibility and name the standard out loud.",
                body: [
                    "With a lead, watch one responsibility from start to record. Say the standard before you do the step.",
                    "Write the point where a new person usually hesitates. That note tells the facilitator which lesson to open next.",
                    "You are done when you can explain the step without reading it off a card.",
                ],
            },
            {
                id: "care-check",
                title: "Shift readiness",
                minutes: 6,
                kind: "assessment",
                summary: "The check a lead uses before a step is done alone.",
                body: ["Answer from the lesson, not from a different site's habit."],
                questions: [
                    {
                        prompt: "When is someone ready to do a step alone?",
                        choices: [
                            "After they have watched it and passed the check",
                            "After they have worked anywhere in care before",
                            "After they finish a full day of slides",
                        ],
                        answer: 0,
                    },
                ],
            },
        ],
    },
    {
        slug: "working-across-teams",
        title: "Working Across Teams",
        category: "Onboarding",
        audience: "New and moving staff",
        summary: "How work moves between departments, and what each side owes the other.",
        lessons: [
            {
                id: "two-sides",
                title: "Two teams, one piece of work",
                minutes: 8,
                kind: "lesson",
                summary: "Name both sides of a handoff before you blame the delay.",
                body: [
                    "Work slows down where two departments each think the other is holding it.",
                    "This lesson asks you to name the sender, the receiver, and the moment the work is actually someone else's.",
                    "If that moment is unclear, the fix is a shared step, not a longer meeting.",
                ],
            },
            {
                id: "draw-it",
                title: "Draw the handoff",
                minutes: 11,
                kind: "exercise",
                summary: "Sketch one cross-team handoff in four boxes.",
                body: [
                    "Use four boxes: start, the work, the handoff, done. Put a name on the handoff box.",
                    "If you cannot name a person or a role, that is the gap the path should close.",
                    "Share the sketch with the other department before you treat it as the standard.",
                ],
            },
        ],
    },
    {
        slug: "mapping-the-work",
        title: "Mapping the Work",
        category: "Leadership",
        audience: "Operations and learning leads",
        summary: "Turn how people actually complete a task into a path a cohort can follow.",
        lessons: [
            {
                id: "watch-first",
                title: "Watch the work before you design",
                minutes: 8,
                kind: "lesson",
                summary: "The path should describe the work people do, not the work the org chart implies.",
                body: [
                    "Start with one task from start to finish. Sit with the person who does it. Write the steps they actually take, including the workaround.",
                    "The workaround is usually the real process. Training that ignores it will be skipped.",
                    "Only then do you decide which steps become a lesson, an exercise, or a check.",
                ],
            },
            {
                id: "three-steps",
                title: "Map, design, develop",
                minutes: 9,
                kind: "exercise",
                summary: "Take one task through the three steps LearnFlow is built around.",
                body: [
                    "Map: list the steps and where the knowledge lives today.",
                    "Design: choose which steps are lessons, which are practice, and which need a check before someone is cleared.",
                    "Develop: name who is assigned, and what 'the cohort is done' means. Then mark this exercise complete.",
                ],
            },
            {
                id: "map-check",
                title: "Would a new hire follow it?",
                minutes: 5,
                kind: "assessment",
                summary: "A check on whether the map is usable.",
                body: ["Answer as a learning lead reviewing someone else's map."],
                questions: [
                    {
                        prompt: "A process map leaves out the workaround people actually use. What is wrong with the training built from it?",
                        choices: [
                            "Nothing, the official steps are the ones that matter",
                            "People will skip it, because it does not match the work",
                            "It should be longer, with more policy language",
                        ],
                        answer: 1,
                    },
                ],
            },
        ],
    },
];

export const paths: LearningPath[] = [
    {
        id: "new-cohort",
        title: "New hire cohort",
        summary: "The path for a group joining at the same time, from day one through the first handoff.",
        courseSlugs: ["new-hire-onboarding", "working-across-teams", "handoff-checklist"],
    },
    {
        id: "required",
        title: "Required this month",
        summary: "Compliance and care-team lessons with a due date, assigned to everyone who needs the standard.",
        courseSlugs: ["compliance-essentials", "care-team-basics"],
    },
    {
        id: "leads",
        title: "For managers",
        summary: "How a lead maps the work, keeps one standard, and coaches someone who falls behind.",
        courseSlugs: ["mapping-the-work", "leadership-basics", "customer-experience"],
    },
];

export const cohort: CohortMember[] = [
    { name: "Maya Ortiz", role: "New hire", courseSlug: "new-hire-onboarding", progress: 75 },
    { name: "Jonah Adeyemi", role: "New hire", courseSlug: "new-hire-onboarding", progress: 40 },
    { name: "Priya Shah", role: "Care team", courseSlug: "care-team-basics", progress: 90 },
    { name: "Elena Vasquez", role: "Service", courseSlug: "customer-experience", progress: 55 },
    { name: "Chris Nguyen", role: "New hire", courseSlug: "working-across-teams", progress: 20 },
    { name: "Samira Haddad", role: "Manager", courseSlug: "leadership-basics", progress: 60 },
];

export type Enrollment = {
    required: boolean;
    due?: string;
};

export const enrollments: Record<string, Enrollment> = {
    "new-hire-onboarding": { required: true, due: "Dec 18" },
    "compliance-essentials": { required: true, due: "Friday" },
    "care-team-basics": { required: true, due: "Dec 20" },
    "mapping-the-work": { required: true, due: "Dec 18" },
    "leadership-basics": { required: false, due: "Dec 22" },
    "customer-experience": { required: false },
};

export function enrollmentFor(slug: string) {
    return enrollments[slug];
}

export function assignedCourses() {
    return courses.filter((course) => enrollments[course.slug]);
}

export type WorkItem = {
    course: Course;
    lesson: Lesson;
    due?: string;
    required: boolean;
};

export function workItems(): WorkItem[] {
    return assignedCourses().flatMap((course) => {
        const enrollment = enrollments[course.slug];
        return course.lessons
            .filter((lesson) => lesson.kind !== "lesson")
            .map((lesson) => ({
                course,
                lesson,
                due: enrollment.due,
                required: enrollment.required,
            }));
    });
}

export function getCourse(slug: string) {
    return courses.find((course) => course.slug === slug);
}

export function getLesson(slug: string, lessonId: string) {
    const course = getCourse(slug);
    const lesson = course?.lessons.find((item) => item.id === lessonId);
    if (!course || !lesson) return null;
    const index = course.lessons.findIndex((item) => item.id === lessonId);
    return { course, lesson, index };
}

export function lessonCount(course: Course) {
    return course.lessons.length;
}

export function courseMinutes(course: Course) {
    return course.lessons.reduce((total, lesson) => total + lesson.minutes, 0);
}
