# LearnFlow

LearnFlow is a demo learning platform for organizations that need one way to onboard people, run required training, and keep process knowledge in the same place as the work.

Employees move through courses, assignments, exercises, and assessments. Managers see who is ready. Facilitators turn a mapped workflow into a path every cohort can follow.

## What the demo shows

- Onboarding, compliance, leadership, and customer-experience paths
- Progress for a cohort instead of one-off training
- Assessments that show who is ready to work the standard
- A place to capture the knowledge that usually stays with a few people

## Tech stack

- **Next.js 16**
- **React 19**
- **Tailwind CSS 4**
- **shadcn/ui**
- **Motion**
- **TypeScript**

## Run it locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` if you want to set the public name and URL:

```env
NEXT_PUBLIC_APP_NAME="LearnFlow"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Open [http://localhost:3000](http://localhost:3000). The product preview lives at [http://localhost:3000/dashboard](http://localhost:3000/dashboard).
