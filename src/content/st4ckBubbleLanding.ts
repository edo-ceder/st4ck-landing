export const bubbleLanding = {
  eyebrow: "The software that helps companies manage their Bubble apps",
  headline: "Own your Bubble app.",
  body:
    "Your app should not become a black box because it was built in Bubble. ST4CK helps you understand what it does, investigate problems, and manage the software you pay for.",
  primaryCta: "Talk about your Bubble app",
  secondaryCta: "Keep the future open",
  integrations: ["Bubble.io", "GitHub", "Slack", "ChatGPT", "Claude"],
} as const;

export const bubbleQuestion = {
  app: "Claude",
  question:
    "A customer says their booking confirmation never arrived. Is this a workflow issue, an API problem, or a data problem?",
  sources: ["Bubble workflows", "Connected records", "Available logs", "Product guides"],
  answer:
    "The confirmation workflow calls the external service after the reservation is created. The first place to investigate is the handoff between that workflow and the API response; the related records and available log evidence are already connected.",
} as const;

export const bubbleToday = [
  {
    title: "Understand the app you already have",
    body: "Import your Bubble app structure so screens, data types, UI workflows, custom events, API workflows, and scheduled processes are no longer hidden inside an editor.",
  },
  {
    title: "Troubleshoot with the right evidence",
    body: "Bring together connected Bubble records, available app logs and diagnostics, and the project’s workflow map before escalating an issue.",
  },
  {
    title: "Ask in the AI you already use",
    body: "Use ChatGPT or Claude to ask owner-level questions. ST4CK supplies only the project context and permissions you approve.",
  },
] as const;

export const bubbleFuture = [
  {
    title: "A usable map of the system",
    body: "Keep a structured understanding of screens, data, workflows, rules, and integrations—not just a Bubble editor that only one specialist can read.",
  },
  {
    title: "Frontend and backend behavior, explained",
    body: "Trace Bubble UI triggers through workflows, custom events, APIs, scheduled jobs, and database-triggered flows. The Bubble-aware browser and QA tools help turn repeatable journeys into evidence a future team can test against.",
  },
  {
    title: "A cleaner handoff to what comes next",
    body: "Use the imported code tree, product documentation, and GitHub mirror where you choose to create one as the starting point for a future build—not a blank-sheet rewrite.",
  },
] as const;

export const bubbleControlPoints = [
  "Connect test and live Bubble environments separately.",
  "Keep credentials with ST4CK; connected AI apps receive only the approved, project-scoped access.",
  "Use read-only context for understanding and investigation; changes remain explicit, role-limited actions.",
] as const;
