export const landingBrief = {
  positioning: "ST4CK. Own your software.",
  primaryAudience: "Clients, app owners, product owners, and operations leaders responsible for a software project.",
  secondaryAudience: "Development teams and agencies that want clients to get useful answers without becoming the support desk.",
  promise:
    "ST4CK gives the people accountable for a product direct, controlled access through the AI they already use to understand imported code, connected product context and data, investigate questions, and use only actions they are permitted to take.",
  voice: "Clear, calm, practical, and specific. No generic AI promises or production-key hand-waving.",
} as const;

export const landingHero = {
  eyebrow: "The product lifecycle platform everyone on your team actually wants to use.",
  headline: "Own your software.",
  body:
    "Your product should not become a black box because someone else built it. Ask about it in the AI you already use; ST4CK brings the project context and boundaries behind the answer.",
  aiAppLine: "Ask in ChatGPT, Claude, or another supported AI app—without learning another place to get answers.",
  primaryCta: "Request a walkthrough",
  secondaryCta: "See how it works",
} as const;

export const heroUseCases = [
  {
    label: "Yuval · Webiz",
    person: "Yuval",
    aiApp: "ChatGPT",
    question:
      "I have just spoken with a stakeholder. Can you turn this into a Webiz spec and show the booking and wallet rules we still need to decide?",
    sources: ["Product guides", "Product state", "Tasks and issues"],
    answer:
      "The interview points to the booking flow, wallet ownership, and package rules as the decisions to settle first. I have structured the open questions into a build-ready spec and linked the related engineering work.",
  },
  {
    label: "WonderMe",
    person: "WonderMe's operator",
    aiApp: "Claude",
    question:
      "Why are customers getting stuck when they change plans, and what should the team investigate first?",
    sources: ["Product guides", "Connected data", "Tasks and issues"],
    answer:
      "The change-plan journey crosses the payment workflow and account settings. Start with the plan-change validation and the linked support history; the relevant workflow and data context are ready for the team to investigate.",
  },
  {
    label: "Ori",
    person: "Ori's operator",
    aiApp: "Claude",
    question:
      "What happened in the marketplace today, and which buyer or order patterns need my attention?",
    sources: ["Connected data", "Product state", "Product guides"],
    answer:
      "Today’s marketplace view connects orders, arrangements, and daily picks. The answer highlights the changes worth reviewing and points to the exact product journey behind them.",
  },
  {
    label: "Plenty",
    person: "Plenty's team",
    aiApp: "ChatGPT",
    question:
      "What changed in this release, and are the right regression tests covering it before we ship?",
    sources: ["Imported code", "Tasks and issues", "Product guides"],
    answer:
      "This release touches the product areas connected to the open delivery work. The relevant regression coverage is linked to the changes, so the team can see what is ready and what still needs a check.",
  },
] as const;

export const ownershipSteps = [
  {
    title: "See",
    body: "Bring together imported code, requirements, connected product data, and the state behind the answer.",
  },
  {
    title: "Ask",
    body: "Get a direct explanation of how your product works, what changed, and where to look next.",
  },
  {
    title: "Act",
    body: "Run only the published actions your role is allowed to use, with the right confirmation for changes.",
  },
] as const;

export const contextSources = [
  {
    title: "Imported code and logic",
    body: "Find the implementation behind a behaviour without asking someone to translate it first.",
  },
  {
    title: "Requirements, guides, and decisions",
    body: "Keep the product knowledge that matters close to the questions it needs to answer.",
  },
  {
    title: "Connected product data and state",
    body: "Understand configured product data and the current state of the sources your team connects.",
  },
  {
    title: "Versions, tasks, and issues",
    body: "See the delivery context around a question instead of restarting the conversation from scratch.",
  },
  {
    title: "Investigation and integrity evidence",
    body: "Diagnose before escalating, with the checks and operational evidence your team has made available.",
  },
  {
    title: "Published, permitted actions",
    body: "Move work forward only through actions your team has explicitly defined and allowed.",
  },
] as const;

export const controlPoints = [
  "Access is connected to a specific project and member role.",
  "The requested permissions are shown before an AI app is connected.",
  "Read access stays read-only; published actions have a defined scope and allowed roles.",
  "Action history is recorded, while sensitive project credentials stay with ST4CK, not the AI app.",
] as const;

export const teamMessage = {
  eyebrow: "For software teams and agencies",
  headline: "Give clients ownership. Give developers something they’ll love working with.",
  tagline: "ST4CK. Your boss will thank you. Your devs will love you.",
  body:
    "Give clients direct AI-powered access to understand their software and resolve routine product questions—while giving developers a connected place to build, investigate, and move meaningful work forward.",
  points: [
    "Clients arrive with a clearer question and the relevant context.",
    "Product and support conversations stay tied to the software people actually run.",
    "Your team decides what can be seen and what can be done.",
  ],
} as const;

export type WalkthroughField = {
  name: string;
  label: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  required?: boolean;
  rows?: number;
};

export const walkthroughRequest = {
  anchorId: "request-a-walkthrough",
  submitEmail: "privacy@st4ck.io",
  subject: "ST4CK walkthrough request",
  intro:
    "Tell us a little about the product you are responsible for. The form opens an email with your details filled in so we can arrange a walkthrough.",
  fields: [
    {
      name: "name",
      label: "Name",
      type: "text",
      placeholder: "Your name",
      required: true,
    },
    {
      name: "email",
      label: "Work email",
      type: "email",
      placeholder: "you@company.com",
      required: true,
    },
    {
      name: "company",
      label: "Company or team",
      type: "text",
      placeholder: "Company, studio, or product team",
      required: true,
    },
    {
      name: "product",
      label: "What would you like to understand or improve?",
      type: "textarea",
      placeholder: "A recurring support question, a live product issue, a handover gap…",
      required: true,
      rows: 4,
    },
  ] satisfies WalkthroughField[],
} as const;

const formValue = (value: FormDataEntryValue | null) => {
  if (typeof value !== "string") return "";
  return value.trim();
};

export function buildWalkthroughMailto(formData: FormData) {
  const lines = [
    "ST4CK walkthrough request",
    "",
    ...walkthroughRequest.fields.map((field) => {
      const value = formValue(formData.get(field.name));
      return `${field.label}: ${value || "-"}`;
    }),
  ];

  return `mailto:${walkthroughRequest.submitEmail}?subject=${encodeURIComponent(
    walkthroughRequest.subject,
  )}&body=${encodeURIComponent(lines.join("\n"))}`;
}
