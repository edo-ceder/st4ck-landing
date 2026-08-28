export type LegalSection = {
  title: string;
  body: string;
  items?: string[];
};

export type LegalDocument = {
  title: string;
  effectiveDate: string;
  intro: string;
  sections: LegalSection[];
};

export const legalContactEmail = "privacy@st4ck.io";

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  effectiveDate: "July 2, 2026",
  intro:
    "This working Privacy Policy describes how st4ck handles account data, project data, connector activity, support information, and LLM-assisted workflows while we prepare st4ck for Early Design Partners, formal ChatGPT app review, and Claude connector approval. It is intended to be clear enough for project owners deciding whether to connect their app data to st4ck and to Claude or ChatGPT. It is not final legal advice and should be reviewed by counsel before public launch, customer onboarding, or formal marketplace submission.",
  sections: [
    {
      title: "Who we are and what this policy covers",
      body:
        "st4ck provides an agent-first product lifecycle platform for product owners, developers, QA engineers, stakeholders, and project operators. This policy covers the st4ck website, the st4ck app, hosted connector and MCP surfaces, project documentation, support workflows, and related services. It also covers situations where an authorized user connects st4ck to an LLM client such as ChatGPT, Claude, Claude Code, Codex, or another approved agent client. When a connected LLM provider receives project data, that provider may also process the data under its own terms and privacy commitments.",
      items: [
        "The policy applies to project data stored in st4ck and project data exposed through approved connector tools.",
        "The policy does not replace the privacy commitments of the app owner whose end-user data is connected to st4ck.",
        "The policy should be read together with the Terms of Use and any project-specific data processing agreement.",
      ],
    },
    {
      title: "Account, identity, and membership data",
      body:
        "We process information needed to create and secure accounts, authenticate users, manage sessions, invite members, assign roles, and enforce project permissions. This may include names, email addresses, login identifiers, authentication metadata, project membership records, role assignments, organization or team information, invitation records, OAuth grants, connector approvals, API keys, token metadata, access timestamps, and security or audit records. We use this data to decide who can access a project, which tools they can use, and whether a connected agent is acting on behalf of an authorized user.",
      items: [
        "Role and project membership data is part of the access-control system.",
        "Connector approvals and OAuth grants may be logged so a project owner can understand what access has been authorized.",
        "API keys and connector credentials should be treated as sensitive security information.",
      ],
    },
    {
      title: "Project data we may process",
      body:
        "Project owners decide what project information they add or connect to st4ck. Depending on the project, st4ck may process stakeholder interviews, meeting notes, requirements, user stories, acceptance criteria, technical specs, PRD nodes, business rules, user roles, app screens, backend flows, integrations, API descriptions, code imports, Bubble exports, database schemas, live or staging data metadata, dev tasks, comments, support issues, QA suites, test cases, reusable test components, execution logs, screenshots, traces, release evidence, and audit records. Some connected projects may include information about the app owner's end users, customers, employees, contractors, or marketplace participants.",
      items: [
        "Project owners are responsible for deciding whether they have the right to connect a data source or codebase to st4ck.",
        "st4ck is designed to keep project data project-scoped and not intentionally expose one customer's project data to another customer.",
        "Project data can include confidential business information, source code, operational records, and personal data from the app owner's product.",
      ],
    },
    {
      title: "ChatGPT, Claude, and LLM processing",
      body:
        "When a project owner or authorized user connects ChatGPT, Claude, or another LLM client to st4ck, st4ck may send project data to the connected LLM provider so the agent can answer questions, inspect product context, assist with technical support, generate issues, analyze product data, search approved code context, or help author and review QA tests. st4ck applies project-scoped and role-based restrictions before exposing tools or data to connectors, but the connected LLM provider may process the prompts, tool outputs, files, and responses according to that provider's own policies and the user's plan or workspace settings.",
      items: [
        "Project owners should disclose in their own apps that authorized operators may use LLM tools to analyze project, support, operational, or user data where applicable.",
        "Users should not connect sensitive data to ChatGPT, Claude, or another LLM client unless they are authorized to do so and the provider terms are acceptable for that project.",
        "LLM outputs can be inaccurate and should be reviewed before being used for production, legal, financial, medical, security, or customer-impacting decisions.",
      ],
    },
    {
      title: "How we use project data",
      body:
        "We use project data to provide and improve the st4ck service. This includes generating and maintaining product documentation, requirements, specs, code context, data context, dev tasks, issue records, QA tests, test execution evidence, release confidence views, connector responses, support workflows, and audit-oriented records. We may also use aggregated or de-identified operational information to understand service reliability, feature usage, performance, and abuse risks. We do not sell project data. We do not use one customer's identifiable project data to provide another customer with that customer's private project content.",
      items: [
        "The main use of project data is to make the project understandable and actionable for authorized humans and their agents.",
        "Connector responses are generated from the project context available to the authorized user and tool scope.",
        "Operational logs may be used to debug service failures, investigate abuse, and maintain security.",
      ],
    },
    {
      title: "Role-scoped access controls",
      body:
        "st4ck is designed around project-level permissions. Project owners can invite members and assign roles such as owner, editor, developer, QA, contributor, support, or viewer depending on the product configuration. Connector access should inherit the user's live project membership and role. This means that approving a ChatGPT app, Claude connector, MCP client, or API key should not give the agent more access than the person or project token already has. If membership is removed, a role is downgraded, or connector access is revoked, the affected tools should stop working or reduce capability according to the new role.",
      items: [
        "Project-scoped tools should fail closed when the user is not a member of the requested project.",
        "Read-only connector modes should be enforced server-side, not only described in UI copy.",
        "Sensitive operations such as issue writes, code access, QA signing, token management, and administrative settings should be gated by role and scope.",
      ],
    },
    {
      title: "OAuth, connectors, and revocation",
      body:
        "st4ck may support OAuth-style authorization, API keys, project tokens, and hosted MCP connector endpoints. These mechanisms let an authorized user approve a client, such as ChatGPT or Claude, to call st4ck tools on their behalf. We may store token metadata, approval timestamps, scopes, project identifiers, user identifiers, redirect or client metadata, expiration times, refresh-token rotation records, and revocation records. Project owners and users should be able to revoke connector access, rotate project keys, remove members, or disconnect integrations when access is no longer needed.",
      items: [
        "Connector approval screens should describe whether access is read-only or includes write actions such as creating or updating issues.",
        "OAuth or connector scopes should be limited to the capabilities needed for the user workflow.",
        "Revocation should prevent future tool calls, although prior LLM conversations or provider-side logs may remain subject to the connected provider's policies.",
      ],
    },
    {
      title: "Connected data sources and third-party services",
      body:
        "A st4ck project may connect to third-party services such as code hosting providers, Bubble apps, Supabase projects, databases, Figma files, issue trackers, calendars, or LLM providers. st4ck may process metadata, credentials, tokens, schemas, code, documents, app exports, database query results, and related records from those services where the project owner has configured access. Each connected service may have its own privacy policy, service terms, data retention rules, and security controls. Project owners are responsible for ensuring that connecting those services to st4ck is permitted by their own customer commitments and vendor agreements.",
      items: [
        "We aim to request the minimum practical access needed for the configured integration.",
        "Some data-source tools may be read-only, while others may create issues, update project records, or trigger test runs.",
        "Project owners should regularly review connected services and remove integrations they no longer use.",
      ],
    },
    {
      title: "Security safeguards",
      body:
        "We use technical and organizational safeguards intended to protect project data, including authentication, project-scoped permissions, role checks, scoped credentials, hashed or otherwise protected token storage where appropriate, logging, and audit-oriented workflows. No online service can guarantee absolute security. Users should protect their accounts, use strong authentication practices, avoid sharing credentials, limit connector scopes, and promptly report suspected unauthorized access. st4ck should not be used to store secrets or regulated data unless the customer's legal, security, and compliance reviewers have approved that use.",
      items: [
        "Connector tokens and API keys should be kept confidential and rotated when access changes.",
        "Sensitive credentials should not be pasted into prompts, support tickets, requirements, specs, or QA test text.",
        "Security, privacy, connector, or data deletion concerns can be sent to privacy@st4ck.io.",
      ],
    },
    {
      title: "Retention and deletion",
      body:
        "We retain account data and project data for as long as needed to provide the service, maintain project history, support audits, preserve release and QA evidence, comply with legal obligations, resolve disputes, prevent abuse, and operate backups. Project owners may request deletion of project data, connector credentials, or account data by contacting us. Some information may be retained for a limited period in backups, logs, security records, billing records, or audit records where permitted or required. When deletion is appropriate, we will delete or de-identify data in a commercially reasonable manner.",
      items: [
        "Deleting connector access does not necessarily delete project data already stored in st4ck.",
        "Deleting project data from st4ck does not control copies already sent to a connected LLM provider.",
        "Backup and audit-retention windows should be finalized before public launch and reflected in the production policy.",
      ],
    },
    {
      title: "Your choices and data subject requests",
      body:
        "Depending on where you live and the nature of the data, you may have rights to request access, correction, deletion, portability, restriction, or objection regarding personal data. If you are an end user of an app whose owner uses st4ck, you should usually contact that app owner first because they decide what project data is connected to st4ck and how their own users are notified. If you are a st4ck account holder or project owner, you can contact privacy@st4ck.io for account, project, connector, or data subject requests. We may need to verify your identity and authority before acting on a request.",
      items: [
        "Project owners remain responsible for responding to their own customers where they control the underlying app data.",
        "st4ck can assist with deletion or export requests where the relevant data is stored in st4ck and the requester is authorized.",
        "We may decline or limit requests where required or permitted by law, security needs, fraud prevention, or another user's rights.",
      ],
    },
    {
      title: "International processing and service providers",
      body:
        "st4ck may use hosting, authentication, database, analytics, logging, support, email, payment, security, storage, code hosting, and LLM providers to operate the service. These providers may process data in countries other than where you live or where the project owner's users live. Before public launch, st4ck should maintain a current list of material subprocessors or service providers and publish additional data-processing terms where required. When project data is sent to a connected LLM provider, that provider is a separate processing destination controlled by the user's connector approval, workspace settings, and provider terms.",
      items: [
        "Formal customer onboarding may require a data processing agreement.",
        "Subprocessor and international-transfer details should be finalized with counsel before marketplace approval.",
        "Enterprise customers may need additional contractual commitments before connecting regulated or sensitive datasets.",
      ],
    },
    {
      title: "Children, sensitive data, and regulated use",
      body:
        "st4ck is intended for professional product development and project operations. It is not directed to children. Project owners should not connect children's data, highly sensitive personal data, health data, financial account data, government identifiers, biometric data, or other regulated datasets unless they have confirmed that st4ck, the connected LLM provider, and all relevant contracts and safeguards are appropriate for that use. If a project owner connects sensitive or regulated data, they remain responsible for the required notices, consents, legal basis, access controls, and customer-facing commitments.",
      items: [
        "Avoid sending unnecessary personal data to LLM tools.",
        "Use least-privilege connector scopes and role assignments for sensitive projects.",
        "Review LLM provider data controls before connecting regulated or high-risk data.",
      ],
    },
    {
      title: "Changes to this policy",
      body:
        "We may update this Privacy Policy as st4ck changes, as app and connector approval requirements evolve, or as legal obligations change. If changes are material, we will make reasonable efforts to notify account holders or project owners through the app, website, email, or another appropriate channel. The effective date at the top of the policy shows when this version was last updated. Continued use of st4ck after an updated policy becomes effective means the updated policy applies to future use of the service.",
      items: [
        "This draft should be treated as a launch-preparation artifact until reviewed and approved by counsel.",
        "Formal ChatGPT app and Claude connector submissions should use the final production version.",
        "Questions can be sent to privacy@st4ck.io.",
      ],
    },
  ],
};

export const termsOfUse: LegalDocument = {
  title: "Terms of Use",
  effectiveDate: "July 2, 2026",
  intro:
    "These working Terms describe expected use of st4ck while we prepare the product for Early Design Partners, formal ChatGPT app approval, and Claude connector approval. They are practical launch terms, not final legal advice, and should be reviewed by counsel before public launch or customer onboarding.",
  sections: [
    {
      title: "Authorized use",
      body:
        "You may use st4ck only for projects, code, data, accounts, and connector access that you are authorized to manage. If you connect ChatGPT, Claude, Claude Code, Codex, or another LLM client, you represent that you have authority to expose the relevant project data to that connector and connected LLM provider. You may not use st4ck to access another customer's project, bypass role restrictions, misuse credentials, or send data to an LLM provider when you lack authority to do so.",
    },
    {
      title: "Project data and responsibility",
      body:
        "Project owners are responsible for the project data, user data, code, credentials, and third-party systems they connect to st4ck. st4ck provides tools for requirements, specs, dev tasks, QA tests, support, connector access, and analysis, but you remain responsible for reviewing outputs before relying on them in production or customer-facing decisions. You are also responsible for ensuring that your own privacy policy, terms, customer notices, and vendor agreements permit your intended use of st4ck and any connected LLM provider.",
    },
    {
      title: "Connector behavior",
      body:
        "st4ck connectors are intended to respect project and role restrictions. You may not bypass access controls, use another user's credentials, scrape data outside your authorization, or use connector responses to expose private project data to unauthorized parties. Some connector tools may be read-only, while others may create issues, update project records, or trigger QA workflows if explicitly approved and permitted by your role. You are responsible for reviewing connector scopes before approval.",
    },
    {
      title: "LLM outputs",
      body:
        "ChatGPT, Claude, and other LLM systems can make mistakes. You must review generated requirements, specs, code guidance, QA tests, issue summaries, data analysis, technical support answers, and connector responses before treating them as final or using them to make material decisions. st4ck structures project context for agents, but it does not guarantee that an LLM output is complete, current, accurate, lawful, secure, or suitable for a particular purpose.",
    },
    {
      title: "Security and prohibited conduct",
      body:
        "You may not use st4ck to attack, probe, overload, reverse engineer beyond authorized project access, exfiltrate private data, harvest credentials, violate laws, infringe rights, or interfere with the service. You must keep API keys, connector tokens, OAuth approvals, and account credentials secure. You must promptly revoke access or notify us if you believe credentials or connector access have been compromised.",
    },
    {
      title: "Availability and changes",
      body:
        "st4ck is currently an Early Design Partner product and may change as we prepare formal app and connector review materials. Features, connectors, docs, pricing, security controls, role scopes, tool availability, and demo pages may change. We may suspend or limit access to protect the service, comply with law, address security concerns, or prevent misuse.",
    },
    {
      title: "Questions and review",
      body:
        "Questions about these Terms, privacy, project data, connector approvals, app review requirements, or security concerns can be sent to privacy@st4ck.io. These Terms are a working draft and should be finalized before public launch, formal customer onboarding, or marketplace submission.",
    },
  ],
};
