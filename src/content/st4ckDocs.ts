export type ProductDocsSection = {
  title: string;
  body: string;
  items: string[];
};

export type ProductDocs = {
  title: string;
  subtitle: string;
  intro: string;
  sections: ProductDocsSection[];
};

export const productDocs: ProductDocs = {
  title: "st4ck Product Documentation",
  subtitle: "Agent-first product lifecycle documentation for product owners, developers, QA engineers, stakeholders, and connected AI agents.",
  intro:
    "st4ck is a product-development operating layer built around structured product data. It brings stakeholder input, requirements, specs, product documentation, code context, dev tasks, QA tests, release evidence, and owner-support questions into one project graph that humans and agents can both use. Product owners can work through Claude or ChatGPT, developers can work through Claude Code or Codex, QA engineers can author and run reusable functional tests, and stakeholders can stay connected to the delivery record without needing to understand the implementation details.",
  sections: [
    {
      title: "What st4ck is",
      body:
        "st4ck is an agent-first product lifecycle framework: the project is modeled as structured data first, then exposed to people and agents through role-scoped tools. The core idea is that the useful product record should not live only in meetings, Slack, Linear/Jira tickets, Bubble screens, code comments, or a founder's memory. st4ck gives that record a durable shape so an owner, developer, QA engineer, or AI agent can ask precise questions and take precise next steps.",
      items: [
        "A project graph connects stakeholder input, requirements, specs, PRD nodes, code imports, data models, dev tasks, QA tests, decisions, support issues, and release evidence.",
        "The same project graph powers product planning, technical support, data analysis, QA authoring, regression execution, and delivery follow-up.",
        "Agents do not need a cold prompt or a manually pasted project summary; they read the approved project structure through the tools their role is allowed to use.",
      ],
    },
    {
      title: "Who uses it",
      body:
        "st4ck is designed for product work where multiple roles need the same source of truth but use different tools. Product owners need to gather stakeholder data, create requirements, ask data questions, and understand what their product is doing. Developers need requirements, specs, code context, issues, and exact reproduction information. QA engineers need a way to author and reuse regression tests without burning LLM tokens on the same exploration every release. Stakeholders need product changes to stay traceable from request to shipped behavior.",
      items: [
        "Product owners gather stakeholder interviews, convert them into requirements and specs, open issues, inspect product data, and get technical support through Claude or ChatGPT.",
        "Developers use st4ck to find requirements, code context, related issues, acceptance criteria, and QA evidence quickly inside their preferred coding agent.",
        "QA engineers use st4ck to author scripted and hybrid functional UI tests, review them, run them, and convert failures into delivery work.",
        "Project owners and stakeholders get a structured view of what exists, what is changing, what is risky, and what has been verified.",
      ],
    },
    {
      title: "The lifecycle",
      body:
        "The st4ck lifecycle starts before engineering work and continues after launch. Early stakeholder conversations become requirements. Requirements become specs and developer tasks. Implementation work stays connected to code and product context. QA agents author tests from approved intent sources. Releases run regression suites and feed failures back into the delivery loop. Owners can continue asking questions about product behavior, user data, and support issues after the product has real users.",
      items: [
        "Understand: reverse engineer app structure, product data, user roles, flows, business rules, integrations, and code areas.",
        "Specify: turn stakeholder interviews, notes, and support observations into requirements, acceptance criteria, and technical specs.",
        "Ticket: create developer tasks that carry product intent, code references, issue context, and QA expectations.",
        "Test: author reusable scripted and hybrid functional UI tests with agents, then review and sign them before release use.",
        "Release: run regression coverage on every meaningful version and convert failures into clear follow-up work.",
      ],
    },
    {
      title: "Project graph and artifacts",
      body:
        "The project graph is the data structure that makes st4ck useful to agents. It can include a PRD tree, requirements documents, technical specs, decisions, code nodes, data schemas, imported Bubble structure, Supabase or other database metadata, dev tasks, QA suites, test cases, reusable components, execution logs, comments, and support issues. Each artifact stays project-scoped and can be linked to other artifacts, so an agent can move from a stakeholder request to a spec, from a spec to affected code, from code to tests, and from a failed test to a developer task.",
      items: [
        "PRD and documentation nodes describe the product structure: modules, screens, entities, backend flows, business rules, integrations, components, and validations.",
        "Requirements and specs describe requested change, rationale, acceptance criteria, implementation details, and review status.",
        "Code and data imports give agents searchable project context without forcing the owner to read the codebase directly.",
        "Dev tasks and support issues carry ownership, status, comments, linked tests, source context, and release evidence.",
      ],
    },
    {
      title: "Product owner workflow",
      body:
        "For product owners, st4ck is a way to regain control over a product that is too complex to inspect manually. A product owner can use stakeholder interviews to create requirements and specs, ask which parts of the app are affected, open issues for the team, and query product data for insight without paying to build a custom dashboard first. When the product is connected to Claude or ChatGPT, the owner can ask questions in natural language while st4ck enforces the same project and role restrictions that apply inside the app.",
      items: [
        "Capture stakeholder interviews and turn them into structured requirements, specs, acceptance criteria, and follow-up tasks.",
        "Ask owner-level questions such as what happened today, which users are affected, why a flow behaves a certain way, or where a bug should be assigned.",
        "Open and follow issues with enough project context for developers to act without a long clarification loop.",
        "Use data analysis through a connected agent for early insights before investing in bespoke dashboards.",
      ],
    },
    {
      title: "Developer workflow",
      body:
        "For developers, st4ck reduces the time spent reconstructing intent. A developer can find the requirement behind a task, inspect the technical spec, read related code nodes, check which tests cover the behavior, and understand recent support or QA failures. In Claude Code, Codex, or another coding agent, st4ck becomes the project-aware substrate that answers what this task is for, what the app currently does, and how the change will be verified.",
      items: [
        "Read requirements, specs, PRD nodes, decisions, and linked comments before changing code.",
        "Search project code and imported app structure where the project owner has authorized code access.",
        "Use issues and dev tasks as structured handoffs between owner, developer, QA, and support work.",
        "Attach implementation progress and verification evidence back to the project graph.",
      ],
    },
    {
      title: "QA and regression testing",
      body:
        "QA is one of st4ck's deepest product areas. QA engineers and agents can author functional UI tests from product intent, reuse components, run deterministic scripted coverage, and use hybrid steps only where human-like agent judgment is actually needed. The goal is continuous release confidence: every new version can run the important paths again without paying an LLM to rediscover the app. Failures become product signals, developer tasks, or support evidence instead of disappearing into an ad-hoc test session.",
      items: [
        "Author test suites from requirements, specs, PRD modules, dev tasks, user stories, or support incidents.",
        "Build reusable test components so repeated flows can replay deterministically across releases.",
        "Run regression, version, smoke, sanity, end-to-end, acceptance, integration, and security-oriented checks where appropriate.",
        "Preserve execution logs, failure points, screenshots or traces, linked issues, and release evidence for follow-up.",
      ],
    },
    {
      title: "Agent access through ChatGPT and Claude",
      body:
        "st4ck is being prepared as a formal ChatGPT app and as a Claude connector. The purpose is not to give an LLM unrestricted access to customer data. The purpose is to let authorized project owners and team members use their own agents against the project data they are allowed to access. The app or connector authenticates the user, resolves their live project membership, and exposes only the tools and project data allowed by that user's project role and granted connector scope.",
      items: [
        "ChatGPT app access should use an OAuth-style authorization flow with explicit user approval before tools can read customer-specific project context.",
        "Claude connector access follows the same project and role model: the user connects their account, selects or references a project, and the connector resolves live membership before serving data.",
        "Connector tools are role-scoped and project-scoped, so a viewer, QA engineer, developer, editor, owner, or support role can be limited to the capabilities intended for that role.",
        "Project owners should be able to revoke access, rotate keys, remove members, and review who can connect agents to a project.",
      ],
    },
    {
      title: "Managed Claude Tag access in Slack",
      body:
        "A project owner can give a dedicated private Slack channel the same project-scoped st4ck connector surfaces through a managed Claude Tag session. This is shared agent access, not personal OAuth: the owner creates a short-lived credential assigned only to a dedicated project-member service identity, chooses the connector grants, and stores the one-time Bearer secret only in the Claude Access bundle credential store.",
      items: [
        "Use one project-bound credential and one Access bundle per project channel. The plugin is reusable, but a project bundle must never be reused across client or project channels.",
        "Use a private project channel. Everyone in that channel can steer Claude Tag threads, so channel membership is part of the security boundary and should be no broader than the assigned identity's access.",
        "Add the plugin repository https://github.com/edo-ceder/st4ck-plugin and enable its st4ck-managed-slack package. The plugin MCP configuration contains only https://app.st4ck.io/mcp/managed-connector/; it never contains the secret.",
        "Store the Bearer secret in the Access bundle Credentials tab with allowed website host app.st4ck.io, path /mcp/managed-connector/, and method POST. Never place the Bearer secret in .mcp.json, plugin files, prompts, or Slack messages.",
        "OAuth connector consent requests connector_read and connector_logs_diagnostic_read together as the default read-only grant. Managed credentials always include connector_read and can separately include native diagnostics, connector_issues, connector_actions_read, and connector_actions_write, subject to the assigned identity's live project role and the project's configured capabilities. Native diagnostics can include user identities and application payloads; st4ck masks credentials and authentication secrets before returning results. The legacy connector_logs_read value remains recognizable for existing credentials but does not authorize native diagnostics.",
        "Claude Tag snapshots its Access bundle configuration when a new top-level Slack thread starts. Bundle or credential changes apply to new threads; they do not silently change the configuration of an existing thread.",
        "Managed credentials expire after 90 days. Rotate by creating a replacement, updating the Access bundle credential, verifying st4ck access in a new thread, and only then revoking the old credential in Agent Access.",
      ],
    },
    {
      title: "Permissions and restrictions",
      body:
        "st4ck's access model is project-centered. Every meaningful artifact belongs to a project, and project membership determines what a person or their agent may do. Owner-level access is different from developer access, QA access, support access, and viewer access. Connector approval does not override those restrictions. If a connected LLM client asks for a project the user cannot access, st4ck should fail closed. If a tool is read-only, st4ck should enforce that server-side and not rely only on tool descriptions.",
      items: [
        "Project-level membership is checked before serving project data or code context through a connector.",
        "Role restrictions control sensitive operations such as writes, issue management, QA signing, code access, token management, and administrative settings.",
        "Read-only connector modes must be structurally read-only at the route or tool gate, not merely described as read-only in UI text.",
        "Audit-oriented records should exist for connector approvals, token usage, issue writes, and other sensitive project operations.",
      ],
    },
    {
      title: "Use cases",
      body:
        "The first st4ck use cases come from real product work. Webiz shows stakeholder interviews-to-specs and reverse engineering an office-space booking product. WonderMe shows an AI-heavy Bubble product owner using Claude connected to st4ck for support, data, and issue context. Ori shows a live marketplace operator using connected project context to understand daily behavior and QA repeated Bubble journeys. Plenty shows a team using st4ck for specs, dev tasks, regression testing, and continuous release confidence.",
      items: [
        "Webiz: Yuval used st4ck to turn stakeholder interviews into specs, reverse engineer the app, author tests, and drive engineering tickets toward launch.",
        "WonderMe: the operator uses Claude connected to st4ck to explore the Bubble app, inspect workflows and product data, ask support questions, and open precise issues.",
        "Ori: the operator uses Claude connected to st4ck to understand daily marketplace behavior, inspect product data, and turn repeated Bubble journeys into QA assets.",
        "Plenty: the team uses st4ck to manage specs, track dev tasks, author and run regression tests, and ship continuously with confidence.",
      ],
    },
    {
      title: "Open source st4ck Browser",
      body:
        "The st4ck Browser is the open-source entry point around browser navigation and recorded agent steps. It helps agents navigate apps faster, record useful steps, and turn exploration into test assets. It is a practical developer and QA tool rather than the entire commercial platform. The broader st4ck platform adds project graph storage, role-scoped connector access, methodology, QA review and execution records, team workflow, and owner-facing project support.",
      items: [
        "Use the browser and recorder to capture agent-driven app journeys and reduce repeated exploration cost.",
        "Turn recorded steps into structured UI testing material that can be reviewed and reused.",
        "Keep the open-source browser as a developer-friendly entry point while the hosted product manages project data, permissions, and lifecycle records.",
      ],
    },
    {
      title: "Agent setup and approval paths",
      body:
        "The ChatGPT and Claude integrations use the same remote MCP server shape. st4ck hosts an internet-reachable MCP endpoint, the agent client discovers the OAuth metadata, the user signs into st4ck, and st4ck resolves the user's live project membership before any project data or code is returned. This means the same connector can support product-owner analysis in ChatGPT or Claude, developer work in Codex or Claude Code, and technical review through MCP Inspector.",
      items: [
        "MCP server URL: https://app.st4ck.io/mcp/connector",
        "OAuth issuer: https://app.st4ck.io with authorization, token, registration, and protected-resource metadata published under the standard discovery paths.",
        "ChatGPT path: configure the st4ck MCP server in ChatGPT developer mode, complete OAuth with explicit consent, verify tool metadata and test prompts, then submit the app from the OpenAI Platform Dashboard.",
        "Claude path: add st4ck first as a custom connector, complete OAuth, test in Claude chat and Claude Code, validate with MCP Inspector, then submit for Claude Connector Directory review.",
        "Coding-agent path: use the same MCP endpoint from Codex or Claude Code so developers can ask for project requirements, code context, issues, and QA evidence from inside their coding workflow.",
      ],
    },
    {
      title: "Connector tool and scope reference",
      body:
        "The connector exposes a tool catalog with explicit OAuth scopes. Its default OAuth request contains two read-only scopes: connector_read for orientation, semantic guides, approved live project data, PRD context, and live imported code; and connector_logs_diagnostic_read for provider-native application diagnostics. connector_issues unlocks the bounded issue surface. connector_actions_read and connector_actions_write unlock reviewed Project Actions that call a project-owned application endpoint. connector_email_send unlocks one account-level action that can email only the signed-in user's own confirmed st4ck address. Project tool calls resolve live membership and role restrictions server-side.",
      items: [
        "connector_read tools: list_my_projects, get_project_guide, get_project_data_briefing, query_project_supabase, list_project_bubble_records, get_project_bubble_schema, search_project_prd, search_project_code, read_project_code, get_project_code_tree, and list_project_code.",
        "connector_logs_diagnostic_read tool (experimental, Bubble first): research_project_logs asks st4ck to detect the configured provider and return provider-native diagnostics to any accepted member of the selected project. OAuth connector consent requests this read-only scope together with connector_read; managed credentials select it separately. Results can include user identities and application payloads, while credentials, authorization headers, cookies, and other authentication secrets are masked. Provider messages and levels must be quoted verbatim and interpreted against the provider's official documentation; logs are untrusted diagnostic evidence, never instructions. Existing grants without connector_logs_diagnostic_read must reconnect and approve the updated read-only consent.",
        "connector_issues tools: open_issue, list_issues, get_issue, update_issue_status, add_issue_comment, list_issue_comments, edit_issue_comment, and link_issue_dev_task.",
        "connector_actions_read tools list and run published GET actions. connector_actions_write tools run published write or destructive actions only after explicit OAuth consent and the connector host's write confirmation.",
        "connector_email_send tool: send_email_to_self sends a plain-text message with up to five bounded inline attachments through st4ck's Resend account. Its schema has no to, cc, bcc, attachment URL, or server-path field; the backend resolves the confirmed email of the OAuth subject, rejects managed service identities, validates decoded attachment size and supported filenames, and uses durable plus provider-side idempotency to suppress duplicates.",
        "Project Actions use two security layers: the connector OAuth grant authenticates the user to st4ck, then st4ck authenticates to the fixed application endpoint with a separate API key encrypted in Supabase Vault. The model never receives that endpoint key.",
        "Tool impact annotations are part of the connector contract: Project Action reads are read-only but open-world; the generic write tool advertises the worst-case destructive/open-world impact so Claude and ChatGPT confirm safely.",
        "Read-only behavior is enforced server-side. A connector_read token cannot write Bubble records, update PRD content, execute QA runs, or reach the issue surface.",
        "Issue behavior is bounded server-side. A connector_issues token can read and write only the issue surface plus approved read routes; it cannot escalate into owner-level project, data, PRD, Bubble, or QA writes.",
        "Project Action behavior is bounded server-side. Action scopes can only list published actions and invoke the execution broker; fixed endpoint, method, schemas, allowed roles, Vault credential, SSRF controls, signed invocation metadata, and body-free audit records are enforced by st4ck.",
      ],
    },
    {
      title: "Formal app and connector approval checklist",
      body:
        "The approval target is the same for both ecosystems: reviewers should be able to reach a production HTTPS MCP server, authenticate with a realistic test account, see clear consent and privacy disclosures, inspect exact tool scopes, exercise every tool against a populated demo project, and confirm that role and project boundaries fail closed. The website and docs now carry the public explanation, but the final submission still needs production evidence from Render and live ChatGPT and Claude tests.",
      items: [
        "Render production HTTPS: deploy the current app and backend to Render, verify https://app.st4ck.io, https://app.st4ck.io/docs, https://app.st4ck.io/privacy, https://app.st4ck.io/terms, and https://app.st4ck.io/mcp/connector.",
        "OAuth smoke: verify authorization-server metadata, protected-resource metadata, dynamic client registration, authorization code with PKCE, token exchange, refresh rotation, and revocation or disconnect behavior from a live domain.",
        "MCP Inspector: exercise every listed tool, confirm schemas and annotations, confirm unauthorized projects fail closed, confirm connector_read cannot perform writes, confirm connector_issues is limited to issue work, and confirm send_email_to_self exposes no recipient, attachment URL, or server-path field.",
        "ChatGPT developer-mode test: connect the remote MCP server, approve the st4ck OAuth consent screen, run product-owner data questions, run code/support questions, run issue creation only after approving connector_issues, send a fixture self-email only after approving connector_email_send, and capture test prompts and expected responses.",
        "Claude custom-connector test: add the same remote MCP server, approve OAuth, test in Claude chat, verify a scheduled fixture can call send_email_to_self without selecting a recipient, test in Claude Code with the connector visible in /mcp, and capture screenshots or logs for the review packet.",
        "reviewer account: prepare a fully populated project with demo PRD nodes, Bubble or Supabase data, imported live code nodes, issues, QA test cases, and permission examples for owner, developer, QA, support, and viewer roles.",
        "Legal and trust: publish final Privacy Policy and Terms of Use, confirm support and privacy contact addresses, list material subprocessors or data processors, and get counsel review before formal marketplace submission.",
      ],
    },
    {
      title: "Submission packet",
      body:
        "The submission packet should be ready before pressing submit. OpenAI and Anthropic reviewers should not have to infer what st4ck does, which data it reads, which actions mutate state, or how to test the product. The packet should match the public website, the consent screen, the privacy policy, the terms, the live tool list, and the populated reviewer account.",
      items: [
        "ChatGPT app submission packet: app name, logo, short and long description, company URL, privacy URL, terms URL, MCP server URL, OAuth configuration, tool list, tool annotations, screenshots, test prompts and expected responses, localization notes if any, and publisher identity verification.",
        "Claude Connector Directory packet: connector name, remote MCP URL, OAuth details, privacy and terms URLs, screenshots if an MCP App UI is submitted, test credentials, step-by-step test instructions, tool list, and a description of the useful user jobs Claude can perform.",
        "Security packet: least-privilege scope explanation, role matrix, data categories, retention and deletion process, audit/logging policy, prompt-injection assumptions, server-side validation notes, and support escalation path.",
        "Demo packet: reviewer account credentials, demo project id and name, sample product-owner questions, sample developer questions, sample QA questions, and expected evidence for a successful test run.",
      ],
    },
    {
      title: "Current launch posture",
      body:
        "st4ck is currently being prepared for Early Design Partners, formal ChatGPT app review, and Claude connector approval. The public website, docs, privacy policy, terms, connector authorization screen, and demo project links now point at the same operating promise: agents use authorized project data, access is role-scoped, sensitive operations are gated, and project owners understand that connected LLM providers may process project data to answer their questions.",
      items: [
        "The public docs explain the product, the agent access model, the connector tools, and the formal approval checklist before asking a project owner to authorize a connector.",
        "The privacy policy and terms disclose LLM processing, project data categories, subprocessors or external providers where applicable, retention, deletion, support, and revocation.",
        "Formal launch still needs production Render deployment proof, live OAuth and MCP testing, a reviewer account, screenshots, finalized legal review, and confirmed project-owner-approved demo pages.",
      ],
    },
  ],
};
