# Posit Assistant ChatGPT OAuth

**Independent community project. Not affiliated with or endorsed by OpenAI or Posit.**

Free, MIT-licensed source and a manually installable VSIX. This project does not redistribute Positron or Posit Assistant. Download those applications from their official distributors.

An MIT-licensed local prototype that connects **Posit Assistant** to the documented ChatGPT subscription Responses route. It uses browser consent and OAuth, without an OpenAI API key. Account eligibility must be established by live consent and a successfully completed response; documentation alone does not establish your account's access.

## Install and use

**Positron Pro in a browser on Posit Workbench:** use the [Workbench setup guide](WORKBENCH.md). Version 0.3.0 supports a server Node extension host and adds encrypted sign-in transfer from local Positron; normal desktop sign-in remains available. Workbench support is experimental and has not been live-verified on a server.

1. Download the latest published VSIX from this repository's [GitHub Releases](https://github.com/ClickMe1234/posit-assistant-chatgpt-oauth/releases), or build this version with `npm ci` followed by `npm run package` to produce `artifacts/posit-assistant-chatgpt-oauth-0.5.0.vsix`. In Positron, run **Extensions: Install from VSIX** and choose it. Reload if requested. The predecessor integration was verified on Windows, Positron 2026.09.0 and Assistant 1.7.0; see the verification notes for the distinction between that live run and this release's automated tests.
2. Run **ChatGPT OAuth: Continue with ChatGPT**. Complete login, select your workspace and consent in the system browser. Returning accounts reuse their issued registration.
3. Run **ChatGPT OAuth: Discover Account Models**, then **ChatGPT OAuth: Verify Subscription Stream**. A stream must reach `response.completed` to count as success.
4. Run **ChatGPT OAuth: Connect Posit Assistant**. When both legacy registration commands are available, setup is automatic. On hosts with the Assistant provider editor, follow the prompts to add a custom **OpenAI** provider named **ChatGPT OAuth (local)**, using the displayed loopback Base URL and the copied bridge key. Save in Assistant, then run **Connect Posit Assistant** again to apply Responses protocol and account model metadata. If a migrated provider cannot authenticate, remove it in Assistant and run Connect again to save the current bridge key. The clipboard contains only the local bridge key, so clear or replace it after pasting. OAuth tokens stay in the extension's SecretStorage.
5. Open **Posit Assistant** and select a model belonging to **ChatGPT OAuth (local)**. Use the built-in Assistant conversation and tools.

After first sign-in, a one-time modal explains plan usage and links to usage settings. The status bar says **Using ChatGPT plan** only while an admitted Assistant stream is active through this bridge; clicking it opens usage settings. A signed-in idle connection says **ChatGPT OAuth: ready**. Standalone stream checks say **Verifying ChatGPT plan**. This extension cannot read Assistant's selected model, so it does not claim that an idle Assistant is using this provider. Select **ChatGPT OAuth (local)** in the model picker to route requests here.

**ChatGPT OAuth: Show Connection Status** opens diagnostics without tokens, but they can include your email, registration identifier and local paths. Review/redact them before sharing. **Manage Usage** opens ChatGPT's usage settings. Plan/app limits apply; there is no automatic fallback to separately billed API usage. A usage-limit failure offers **Manage usage** as its primary action.

## Plan usage

When the direct connection shows unavailable balances, install the Codex CLI on the same host as the addon and sign in to Codex with ChatGPT. Run **ChatGPT OAuth: Refresh Codex Plan Balances** from Positron's Command Palette. Look for **Codex** on the right side of the status bar and hover to see the reset and refresh times. Run the command again for a fresh reading. It reports the signed-in Codex account's quota, so use the same ChatGPT account and workspace in both apps if you want to compare them. No credentials are passed from the addon to Codex.

The status bar shows the last reported percentage left in each 5-hour or 7-day window when OpenAI includes Codex-format quota headers on a Responses reply. Hover to see when each balance was reported, its reset time if provided, and the token count for the last completed Assistant request. Missing window data is shown as unavailable. Use **Manage Usage** to check the plan and app limits in ChatGPT settings.

**Show Connection Status** includes input, output and total tokens for each model request when Responses reports them. An Assistant turn that calls tools can make several model requests. When two readings share the same reset time, the addon shows the change in percentage points for the shared window. Other apps can affect that change, and the Responses token counts do not establish the percentage of the plan allowance used by an individual turn.

## Thinking levels

Select **ChatGPT OAuth (local)** in Assistant's model picker, then choose the model's thinking level using the picker's built-in thinking control. The selected level is shown in Assistant and applies to subsequent requests, including tool follow-ups. Available choices depend on the model: lower levels favor speed; higher levels allow more reasoning. On Assistant versions with **Assistant: Default Model: Thinking Effort**, that setting can fix the starting level for new conversations.

The addon declares the account catalog's supported reasoning levels, excluding agent-only modes such as `ultra`. If the catalog omits this metadata, documented GPT-6 and GPT-5.6 families have explicit fallbacks. Unknown families do not acquire guessed thinking controls. See OpenAI's [reasoning guide](https://developers.openai.com/api/docs/guides/reasoning) and [model guide](https://developers.openai.com/api/docs/guides/latest-model?model=gpt-6.1-sol) for model-specific support.

While a request is active, the status bar shows **Thinking: High** (or the level sent). Afterward, **Last thinking** retains the last admitted Assistant request's level; it is a receipt of that request, not the next conversation's selection. Hover for the model and whether the active request used a model default. **Show Connection Status** also includes `reasoningEffort` and `reasoningSource` in each request receipt. When Assistant omits a level, the bridge explicitly sends the catalog's valid default, or the documented default for a recognized family. If no default is known, it leaves the choice to the service and displays **Model default (not reported)**.

Upgrading an existing connection backs up and refreshes this addon's model metadata automatically on activation. Start a new Assistant chat after upgrading to load the thinking controls. If necessary, run **ChatGPT OAuth: Connect Posit Assistant** to refresh the connection manually.

The extension prefers the local UI extension host on desktop and permits a Node workspace extension host on Workbench (`extensionKind: ["ui", "workspace"]`). In Workbench, the bridge and Assistant must share the same server loopback network. Browser sign-in is completed on your PC and transferred in an encrypted, installation-bound file; subsequent credentials and renewal belong to Workbench. See [WORKBENCH.md](WORKBENCH.md). The historical live target was Windows desktop; server support has automated coverage only.

For normal use after the development probes, close the verification/development windows and reopen Positron normally. The installed extension starts its bridge using the saved session. Use one window with this provider at a time, and select **ChatGPT OAuth (local)** in Assistant's model picker.

This release has its own extension ID, OAuth app name, provider name and port. It does not import sessions from the earlier local prototype or from another application. Existing prototype users must sign in afresh. To retire the old prototype, use its own **Sign Out** command before uninstalling it.

Provider setup requires either the legacy add/remove command pair or an Assistant provider editor that permits custom OpenAI providers. Assistant 1.9 moved sign-in into Assistant. Guided setup uses that editor and its credential store and remains subject to administrator restrictions. The guided path is a test build and has not been verified in a live Desktop or Workbench session. [Posit Assistant release notes](https://assistant.posit.co/release-notes/)

## Remove and sign out

On Assistant-managed hosts, follow the prompt to delete the entry in Assistant's provider editor. Run **Remove Assistant Provider** again to clear the extension's ownership record. Signing out stops the bridge and clears extension secrets even if provider deletion still needs to be completed in Assistant.

Run **ChatGPT OAuth: Sign Out** before uninstalling. It aborts in-flight requests, attempts remote renewable-session revocation, deletes all OAuth tokens and the local bridge credential from SecretStorage, removes its Assistant provider and Positron's copy of the local credential, and stops listening. The opaque host ID and non-secret account/client mapping remain for reauthorization, as OpenAI documents. If revocation cannot be confirmed, disconnect the app in ChatGPT Settings.

**Remove Assistant Provider** removes only this integration's provider, preserving sign-in. Then uninstall the extension through Positron's Extensions view. VS Code extensions cannot run an uninstall hook: if you uninstall without cleanup, reinstall to sign out and remove the provider, or remove **ChatGPT OAuth (local)** through Positron's provider dialog and disconnect the app in ChatGPT Settings.

Configuration backups are in this extension's global storage `provider-backups` directory; **Show Connection Status** identifies the last backup. Prefer removing the dedicated entry over restoring an entire backup if you have edited other providers since connection.

## Build and tests

```powershell
npm ci
npm run check
npm test
npm run package
```

The VSIX bundles its runtime OAuth library; installation does not require npm, Python, WSL or an API key. The local endpoint binds to `127.0.0.1` only, rejects browser origins and unexpected Host headers, requires a random 256-bit bearer credential, and never exposes the OAuth tokens. The default port is 17864. Only one bridge instance may bind that port; change **ChatGPT OAuth: Port** and reload if another window owns it.

**Unit/integration tests mock OpenAI network responses.** JWT signature tests use actual generated RSA keys. These tests do not demonstrate subscription eligibility. `test/live-host.cjs` is a separate manual probe for the installed Positron extension host; it opens browser sign-in, discovers account models, runs live inference, connects Assistant and records only token-free results in ignored `.live/` files.

## Protocol and scope

This bridge accepts **Responses** requests at `/v1/responses`; it intentionally does not implement `/chat/completions`. In the inspected Assistant, `openai` defaults to Responses and `openai-compatible` defaults to Chat Completions, with explicit protocol overrides available. This integration uses a custom `openai` entry and explicitly selects `openai-responses`.

The adapter always sends `store: false`, `stream: true` and explicit input history, converts system messages to developer messages, removes unsupported sampling/state parameters, wraps Assistant function tools in a namespace, and flattens returned calls for Assistant's existing SDK. Function calls, IDs, argument deltas, function results and encrypted reasoning are preserved. **Assistant executes tools on your PC**, subject to its own permissions; the bridge does not run tools. Hosted MCP, Responses tool search, Code Interpreter, image generation and other unsupported tools fail explicitly.

The discovered GPT-6 and GPT-5.6 model families advertise image attachments and images returned by local tools such as `getPlot`, matching Assistant 1.7.0's capabilities. PNG, JPEG, GIF and WebP input is declared; unknown model families remain text-only. Image input is supported by the [documented subscription route](https://developers.openai.com/siwc/token-sharing-open-source/preview-limitations) when the selected model accepts it. Image generation remains unsupported. Context limits use the account catalog's context window where supplied, with conservative defaults otherwise. Reconnect Assistant after switching accounts to refresh its model list. It does not claim all catalog metadata is an entitlement guarantee.

Assistant's Responses SDK can send stored-item references when reasoning is off. Because subscription responses use `store: false`, the bridge expands these references from recent output held only in memory, including encrypted reasoning. The cache is account-scoped, bounded to 1000 items / 16 MiB of serialized output, expires items after two hours, and is cleared on sign-out, account switching or bridge shutdown. Missing references produce a local recovery error; the bridge never retrieves private backend history. Only the last 1000 token-free request receipts are retained in memory.

## Updating from 0.2.0 and plot troubleshooting

Install the new VSIX over 0.2.0 and run **Developer: Reload Window**. Your saved sign-in remains in SecretStorage. The extension backs up and updates its existing provider's image flags once, preserving unrelated providers and a disabled provider's state. Start a **new Assistant chat**, select GPT-6.1-Sol under **ChatGPT OAuth (local)**, and ask it to inspect the current plot again. Existing chats may retain the old model capabilities or reference outputs from before the reload.

If the image warning remains, run **ChatGPT OAuth: Connect Posit Assistant**, then start another new chat. If a request fails, open **View > Output**, choose **ChatGPT OAuth**, and copy only the relevant `Request:` receipt. New receipts show `inputImages` and `resolvedReferences` counts without image contents, prompt text or credentials. Do not post the full connection-status output without redacting account details and local paths. A remaining HTTP 404 needs that new receipt for diagnosis; the original report did not include enough detail to establish its precise cause.

Read [FEASIBILITY.md](FEASIBILITY.md) and [VERIFICATION.md](VERIFICATION.md) for evidence and remaining limitations, [PRIVACY.md](PRIVACY.md) for data handling, [SECURITY.md](SECURITY.md) for reporting issues, and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for the bundled library licence.

## Project scope and trademarks

This is a free local extension; account/workspace eligibility and plan or app limits still apply. There is no promise of unlimited usage, availability for every account, or approval by either company. Paid or remotely hosted versions require a separate review of OpenAI's current requirements.

Names of compatible products are used descriptively. OpenAI and ChatGPT are trademarks of their respective owner. Posit, RStudio, and Shiny are trademarks of Posit Software, PBC, all rights reserved, and may be registered in the United States Patent and Trademark Office and in other countries. Positron and Posit Assistant names identify the applications this extension works with. This project uses no company logos.

Official references: [OpenAI plan usage](https://developers.openai.com/siwc/token-sharing-open-source), [OpenAI UI guidance](https://developers.openai.com/siwc/ui-ux-guidelines), [Positron extensions](https://positron.posit.co/extensions.html), and [Posit trademark guidance](https://posit.co/about/trademark-guidelines). This repository does not represent a legal approval or trademark clearance.
