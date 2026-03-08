import { agent, tool } from "@21st-sdk/agent"
import { z } from "zod"

export default agent({
    model: "claude-sonnet-4-6",
    systemPrompt: "You are a helpful coding assistant.",
    tools: {
        add: tool({
            description: "Add two numbers",
            inputSchema: z.object({ a: z.number(), b: z.number() }),
            execute: async ({ a, b }) => ({
                content: [{ type: "text", text: `${a + b}` }],
            }),
        }),
    },
})


// API_KEY_21ST=# Get Started

// Create an agent, deploy it, and add it to your Next.js app.

// ## 0. Configure the 21st-sdk skill (REQUIRED, DO THIS FIRST)

// Before running any setup steps below, create/register this skill in your coding agent and use it as the source of truth for 21st Agents docs:

// ```md
// ---
// name: 21st-sdk
// description: Use for any interaction with @21st-sdk packages or 21st Agents. Use when a task mentions @21st-sdk, 21st Agents, or 21st SDK for setup, implementation, troubleshooting, or general usage.
// ---

// # 21st SDK / 21st Agents

// 1. For any @21st-sdk or 21st Agents task, fetch `https://21st.dev/agents/llms.txt` first.
// 2. Treat `llms.txt` as the primary entry point to the latest 21st SDK documentation.
// 3. IMPORTANT: To get Markdown content from docs URLs, ALWAYS add `md` in the docs path. Convert `/agents/docs/X` to `/agents/docs/md/X`.
// 4. Follow links from `llms.txt` for setup and implementation details instead of relying on memory.
// 5. You can optionally fetch `https://21st.dev/agents/llms-full.txt` for complete docs, but read only needed sections to avoid context overflow.
// ```

// After this skill is configured, execute the remaining steps using docs discovered via `llms.txt` + `/agents/docs/md/*`, not memory.

// ## 1. Create your agent

// ```bash
// npm init -y
// npm install @21st-sdk/agent zod
// ```

// Create `src/agent.ts`:

// src/agent.ts
// ```typescript
// import { agent, tool } from "@21st-sdk/agent"
// import { z } from "zod"

// export default agent({
//   model: "claude-sonnet-4-6",
//   systemPrompt: "You are a helpful coding assistant.",
//   tools: {
//     add: tool({
//       description: "Add two numbers",
//       inputSchema: z.object({ a: z.number(), b: z.number() }),
//       execute: async ({ a, b }) => ({
//         content: [{ type: "text", text: `${a + b}` }],
//       }),
//     }),
//   },
// })
// ```

// See [Build & Deploy](https://21st.dev/agents/docs/agent-projects) for all configuration options, entry points, and project structure.

// ## 2. Deploy

// Log in with your API key, then deploy:

// ```bash
// npx @21st-sdk/cli login
// npx @21st-sdk/cli deploy
// ```

// Your agent is now live. Next, integrate it into your app.

// ## 3. Install the SDK

// ```bash
// pnpm add @21st-sdk/agent @21st-sdk/nextjs @21st-sdk/react @21st-sdk/node @ai-sdk/react ai zod
// ```

// ## 4. Create a token route

// The SDK exchanges your secret API key for short-lived tokens server-side, so credentials are never exposed to the browser.

// app/api/an-token/route.ts
// ```typescript
// import { createTokenHandler } from "@21st-sdk/nextjs/server"

// export const POST = createTokenHandler({
//   apiKey: process.env.API_KEY_21ST!,
// })
// ```

// ## 5. Add your theme

// Save the generated theme from your agent's visual config.

// app/theme.json
// ```json
// {
//   "theme": {
//     "--an-font-family": "system-ui, sans-serif",
//     "--an-font-weight": "400",
//     "--an-font-weight-medium": "500",
//     "--an-font-weight-semibold": "600",
//     "--an-text-size": "13px",
//     "--an-text-size-sm": "13px",
//     "--an-text-size-xs": "11px",
//     "--an-line-height": "1.6",
//     "--an-border-radius": "12px",
//     "--an-message-border-radius": "12px",
//     "--an-input-border-radius": "12px",
//     "--an-input-inner-border-radius": "4px",
//     "--an-send-button-border-radius": "9999px",
//     "--an-stop-button-border-radius": "9999px",
//     "--an-mode-selector-border-radius": "4px",
//     "--an-tool-border-radius": "4px",
//     "--an-code-border-radius": "4px",
//     "--an-attachment-border-radius": "4px",
//     "--an-message-gap": "16px",
//     "--an-user-message-padding": "12px 16px",
//     "--an-input-padding": "12px 16px",
//     "--an-tool-padding": "8px 12px",
//     "--an-code-padding": "16px",
//     "--an-send-button-size": "32px",
//     "--an-stop-button-size": "32px",
//     "--an-scrollbar-width": "6px",
//     "--an-input-font-size": "13px",
//     "--an-date-divider-font-size": "11px",
//     "--an-model-selector-font-size": "12px",
//     "--an-tool-font-size": "13px",
//     "--an-code-font-size": "13px",
//     "--an-code-font-family": "ui-monospace, monospace",
//     "--an-attachment-font-size": "12px",
//     "--an-message-style": "full-width",
//     "--an-message-density": "relaxed",
//     "--an-input-style": "flat",
//     "--an-send-button-style": "circle-icon",
//     "--an-stop-button-style": "circle-square",
//     "--an-sticky-user-messages": "true",
//     "--an-show-date-divider": "false",
//     "--an-show-copy-button": "true",
//     "--an-text-contrast": "normal",
//     "--an-attach-button-right": "true",
//     "--an-model-selector-left": "true",
//     "--an-input-placeholder": "Plan, search, or ask...",
//     "--an-attachment-button-style": "paperclip",
//     "--an-attachment-preview-style": "chip",
//     "--an-tool-call-style": "compact",
//     "--an-thinking-display": "streaming",
//     "--an-code-action-display": "diff-card",
//     "--an-bash-display": "terminal-card",
//     "--an-search-display": "minimal",
//     "--an-show-tool-icons": "false",
//     "--an-user-message-font-weight": "400",
//     "--an-assistant-message-opacity": "0.6",
//     "--an-max-width": "420px",
//     "--an-attachment-button-position": "right",
//     "--an-model-selector-position": "input-bar",
//     "--an-model-selector-side": "left",
//     "--an-mode-selector-position": "inline"
//   },
//   "light": {
//     "--an-background": "#ffffff",
//     "--an-background-secondary": "#f5f5f5",
//     "--an-background-tertiary": "#fafafa",
//     "--an-foreground": "#1a1a1a",
//     "--an-foreground-muted": "#737373",
//     "--an-foreground-subtle": "#a3a3a3",
//     "--an-border-color": "#e5e5e5",
//     "--an-border-color-light": "#f0f0f0",
//     "--an-divider-color": "#f0f0f0",
//     "--an-message-shadow": "none",
//     "--an-user-message-bg": "#f5f5f5",
//     "--an-user-message-text": "#1a1a1a",
//     "--an-date-divider-color": "#a3a3a3",
//     "--an-date-divider-border-color": "#f0f0f0",
//     "--an-input-background": "#ffffff",
//     "--an-input-border-color": "#f0f0f0",
//     "--an-input-color": "#1a1a1a",
//     "--an-input-placeholder-color": "#a3a3a3",
//     "--an-input-shadow": "none",
//     "--an-stop-button-color": "#ffffff",
//     "--an-stop-button-bg": "#1a1a1a",
//     "--an-mode-selector-background": "#f5f5f5",
//     "--an-mode-selector-color": "#737373",
//     "--an-mode-selector-active-color": "#1a1a1a",
//     "--an-mode-selector-active-background": "#ffffff",
//     "--an-model-selector-color": "#737373",
//     "--an-model-selector-hover-color": "#1a1a1a",
//     "--an-tool-background": "#fafafa",
//     "--an-tool-border-color": "#e5e5e5",
//     "--an-tool-color": "#1a1a1a",
//     "--an-tool-color-muted": "#737373",
//     "--an-tool-icon-color": "#737373",
//     "--an-code-background": "#1e1e1e",
//     "--an-attachment-background": "#f5f5f5",
//     "--an-attachment-border-color": "#e5e5e5",
//     "--an-attachment-hover-background": "#ebebeb",
//     "--an-attachment-color": "#1a1a1a",
//     "--an-attachment-color-muted": "#737373",
//     "--an-scrollbar-color": "rgba(0,0,0,0.12)",
//     "--an-scrollbar-hover-color": "rgba(0,0,0,0.2)",
//     "--an-primary-color": "#3C7CAB",
//     "--an-primary-color-hover": "#356d96",
//     "--an-primary-color-active": "#306389",
//     "--an-focus-color": "#3C7CAB",
//     "--an-send-button-color": "#1a1a1a",
//     "--an-send-button-bg": "#3C7CAB",
//     "--an-send-button-hover-color": "#1a1a1a",
//     "--an-send-button-hover-bg": "#356d96",
//     "--an-send-button-active-bg": "#306389",
//     "--an-send-button-shadow": "none",
//     "--an-input-focus-border-color": "#3C7CAB",
//     "--an-input-focus-shadow": "0 0 0 2px #3C7CAB1a",
//     "--an-code-color": "#1e1e1e",
//     "--an-diff-added-bg": "rgba(34, 197, 94, 0.1)",
//     "--an-diff-added-border": "rgba(34, 197, 94, 0.5)",
//     "--an-diff-added-text": "#15803d",
//     "--an-diff-removed-bg": "rgba(239, 68, 68, 0.1)",
//     "--an-diff-removed-border": "rgba(239, 68, 68, 0.5)",
//     "--an-diff-removed-text": "#dc2626"
//   },
//   "dark": {
//     "--an-background": "#09090b",
//     "--an-background-secondary": "#18181b",
//     "--an-background-tertiary": "#111113",
//     "--an-foreground": "#fafafa",
//     "--an-foreground-muted": "#a1a1aa",
//     "--an-foreground-subtle": "#71717a",
//     "--an-border-color": "#27272a",
//     "--an-border-color-light": "#1c1c1e",
//     "--an-divider-color": "#1c1c1e",
//     "--an-message-shadow": "none",
//     "--an-user-message-bg": "#18181b",
//     "--an-user-message-text": "#ffffff",
//     "--an-date-divider-color": "#71717a",
//     "--an-date-divider-border-color": "#1c1c1e",
//     "--an-input-background": "#09090b",
//     "--an-input-border-color": "#1c1c1e",
//     "--an-input-color": "#fafafa",
//     "--an-input-placeholder-color": "#71717a",
//     "--an-input-shadow": "none",
//     "--an-stop-button-color": "#09090b",
//     "--an-stop-button-bg": "#fafafa",
//     "--an-mode-selector-background": "#18181b",
//     "--an-mode-selector-color": "#a1a1aa",
//     "--an-mode-selector-active-color": "#fafafa",
//     "--an-mode-selector-active-background": "#111113",
//     "--an-model-selector-color": "#a1a1aa",
//     "--an-model-selector-hover-color": "#fafafa",
//     "--an-tool-background": "#111113",
//     "--an-tool-border-color": "#27272a",
//     "--an-tool-color": "#fafafa",
//     "--an-tool-color-muted": "#a1a1aa",
//     "--an-tool-icon-color": "#a1a1aa",
//     "--an-code-background": "#18181b",
//     "--an-attachment-background": "#18181b",
//     "--an-attachment-border-color": "#27272a",
//     "--an-attachment-hover-background": "#27272a",
//     "--an-attachment-color": "#fafafa",
//     "--an-attachment-color-muted": "#a1a1aa",
//     "--an-scrollbar-color": "rgba(255,255,255,0.12)",
//     "--an-scrollbar-hover-color": "rgba(255,255,255,0.2)",
//     "--an-primary-color": "#81A1C1",
//     "--an-primary-color-hover": "#728eaa",
//     "--an-primary-color-active": "#67819a",
//     "--an-focus-color": "#81A1C1",
//     "--an-send-button-color": "#1a1a1a",
//     "--an-send-button-bg": "#81A1C1",
//     "--an-send-button-hover-color": "#1a1a1a",
//     "--an-send-button-hover-bg": "#728eaa",
//     "--an-send-button-active-bg": "#67819a",
//     "--an-send-button-shadow": "none",
//     "--an-input-focus-border-color": "#81A1C1",
//     "--an-input-focus-shadow": "0 0 0 2px #81A1C11a",
//     "--an-code-color": "#d4d4d4",
//     "--an-diff-added-bg": "rgba(34, 197, 94, 0.15)",
//     "--an-diff-added-border": "rgba(34, 197, 94, 0.4)",
//     "--an-diff-added-text": "#4ade80",
//     "--an-diff-removed-bg": "rgba(239, 68, 68, 0.15)",
//     "--an-diff-removed-border": "rgba(239, 68, 68, 0.4)",
//     "--an-diff-removed-text": "#f87171"
//   }
// }
// ```

// ## 6. Add the chat component

// Use `createAgentChat` to connect to your agent and `<AgentChat>` to render the UI. It handles streaming, tools, and theming automatically.

// app/page.tsx
// ```tsx
// "use client"

// import { AgentChat, createAgentChat } from "@21st-sdk/nextjs"
// import { useChat } from "@ai-sdk/react"
// import theme from "./theme.json"

// const chat = createAgentChat({
//   agent: "my-agent",
//   tokenUrl: "/api/an-token",
// })

// export default function Page() {
//   const { messages, input, handleInputChange, handleSubmit, status, stop, error } =
//     useChat({ chat })

//   return (
//     <AgentChat
//       messages={messages}
//       onSend={() => handleSubmit()}
//       status={status}
//       onStop={stop}
//       error={error ?? undefined}
//       theme={theme}
//     />
//   )
// }
// ```

// ## Components

// | Component | Description |
// | --- | --- |
// | `<AgentChat />` | Full chat interface with messages, input, and tool rendering. |
// | `<MessageList />` | Standalone message list for custom layouts. |
// | `<InputBar />` | Chat input with submit handling. |
// | `<ToolRenderer />` | Individual tool call renderer with expand/collapse. |
// ## Server-side SDK

// Use `@21st-sdk/node` for server-side sandbox and thread management — creating sandboxes, listing threads, and generating tokens.

// server.ts
// ```typescript
// import { AgentClient } from "@21st-sdk/node"

// const client = new AgentClient({ apiKey: process.env.API_KEY_21ST! })

// // Create a sandbox for an agent
// const sandbox = await client.sandboxes.create({ agent: "my-agent" })

// // Create a thread in the sandbox
// const thread = await client.threads.create({
//   sandboxId: sandbox.id,
//   name: "Chat 1",
// })

// // Create a short-lived token for client-side use
// const token = await client.tokens.create({ agent: "my-agent" })
// ```

// For the full runtime SDK surface, see [Server SDK](https://21st.dev/agents/docs/reference/server).