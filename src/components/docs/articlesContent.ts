import type { Article, ArticleSource } from "@/lib/articles";

/**
 * The articles under `/learn/articles/`. Every claim restates Anthropic's own docs or the Claude
 * Code changelog, and each section names the page it comes from. Dates and versions come from the
 * changelog (https://code.claude.com/docs/en/changelog), checked on the article's `updatedAt` day.
 *
 * Inline forms in text: `code` and [label](href). Code blocks are shown exactly as written.
 */

const DOCS = "https://code.claude.com/docs/en";

const SOURCES = {
  changelog: { label: "Claude Code changelog", href: `${DOCS}/changelog` },
  codeMode: { label: "Run tool calls from code with Code Mode", href: `${DOCS}/code-mode` },
  modsOverview: { label: "Mods overview", href: `${DOCS}/plugins/mods/overview` },
  modsInterface: { label: "Draw in the interface with a mod", href: `${DOCS}/plugins/mods/interface` },
  modsReference: { label: "Mods reference", href: `${DOCS}/plugins/mods/reference` },
  modsEvents: { label: "React to events with a mod", href: `${DOCS}/plugins/mods/events` },
  hooksReference: { label: "Hooks reference", href: `${DOCS}/hooks` },
  claudeShip: { label: "Claude Ship", href: `${DOCS}/claude-ship` },
  shipCommand: { label: "Get a pull request ready with /ship and /steward", href: `${DOCS}/ship-command` },
  shipTroubleshooting: { label: "Troubleshoot /ship and /steward", href: `${DOCS}/ship-command-troubleshooting` },
  codeReviewLocal: { label: "Review locally with /code-review", href: `${DOCS}/code-review-local` },
  codeReview: { label: "Code Review", href: `${DOCS}/code-review` },
  prSteward: { label: "PR Steward", href: `${DOCS}/pr-steward` },
  prStewardSetup: { label: "Set up PR Steward", href: `${DOCS}/pr-steward-setup` },
  approvals: { label: "Claude Approvals", href: `${DOCS}/approvals` },
  hostMarketplace: { label: "Host and maintain a marketplace", href: `${DOCS}/plugins/host-marketplace` },
  skills: { label: "Extend Claude with skills", href: `${DOCS}/skills` },
  permissionModes: { label: "Choose a permission mode", href: `${DOCS}/permission-modes` },
  autoModeConfig: { label: "Configure auto mode", href: `${DOCS}/auto-mode-config` },
  managedSettings: { label: "Deploy managed settings", href: `${DOCS}/managed-settings` },
  sandboxing: { label: "Sandboxing", href: `${DOCS}/sandboxing` },
  mcp: { label: "Connect Claude Code to tools via MCP", href: `${DOCS}/mcp` },
  envVars: { label: "Environment variables", href: `${DOCS}/env-vars` },
  modelConfig: { label: "Model configuration", href: `${DOCS}/model-config` },
  fastMode: { label: "Speed up responses with fast mode", href: `${DOCS}/fast-mode` },
  pluginsOrg: { label: "Manage plugins for your organization", href: `${DOCS}/plugins/org` },
} as const satisfies Record<string, ArticleSource>;

const CODE_MODE_SLUG = "code-mode";
const THEMES_SLUG = "custom-themes-with-mods";
const BLOCKING_HOOKS_SLUG = "hooks-that-block-actions";
const EASEL_SLUG = "easel-charts-mod";
const CLAUDE_SHIP_SLUG = "claude-ship";
const MARKETPLACE_AUTOUPDATE_SLUG = "marketplace-auto-update-change";
const SKILL_SHELL_HOOK_SLUG = "preskillshellcommand-hook";
const MCP_SKILLS_SLUG = "skills-from-mcp-servers";
const V2_1_333_MODS_SLUG = "claude-code-2-1-333-mods-plugins";
const V2_1_334_SLUG = "claude-code-2-1-334-full-panes-hooks";
const V2_1_335_SLUG = "claude-code-2-1-335-interrupt-hook";
const V2_1_336_SLUG = "claude-code-2-1-336-process-open-validate";
const V2_1_337_SLUG = "claude-code-2-1-337-plugin-install-mod-cards";
const V2_1_339_SLUG = "claude-code-2-1-339-model-complete-plugins";
const V2_1_340_SLUG = "claude-code-2-1-340-mv-prompts-skill-limit";
const V2_1_341_SLUG = "claude-code-2-1-341-sandbox-logins-pretooluse";
const V2_1_345_SLUG = "claude-code-2-1-345-hook-model-auto-mode";
const V2_1_346_SLUG = "claude-code-2-1-346-sandbox-bwrap-hook-scripts";
const V2_1_347_SLUG = "claude-code-2-1-347-rm-guard-xargs-tls";
const V2_1_348_SLUG = "claude-code-2-1-348-prompt-attachments-hooks";
const V2_1_349_SLUG = "claude-code-2-1-349-mcp-events-sandbox-prompt";
const V2_1_353_SLUG = "claude-code-2-1-353-mcp-skills-ga-settings-overrides";
const V2_1_354_SLUG = "claude-code-2-1-354-opus-sonnet-5-6-models";
const V2_1_352_SLUG = "claude-code-2-1-352-review-stack-plugin-redirects";

const CODE_MODE: Article = {
  slug: CODE_MODE_SLUG,
  title: "Code Mode in Claude Code, explained",
  description:
    "Code Mode lets Claude write JavaScript that makes many tool calls in one step. How to turn it on, what it needs, its limits and how permissions and hooks apply.",
  headline: "Code Mode: Claude writes JavaScript that calls its tools",
  publishedAt: "2026-11-20",
  updatedAt: "2026-11-24",
  checkedAgainstVersion: "2.1.331",
  relatedSlugs: [BLOCKING_HOOKS_SLUG, THEMES_SLUG],
  sections: [
    {
      id: "what-it-is",
      title: "What Code Mode is",
      blocks: [
        {
          kind: "callout",
          tone: "note",
          text: "Code Mode is experimental and off by default. Anthropic's docs say it may change or be removed in any release. It arrived in Claude Code v2.1.323, released on November 12, 2026.",
        },
        {
          kind: "paragraph",
          text: "Without Code Mode, Claude asks for one tool call at a time, such as Bash, Read or Edit, and reads each result before it decides what to do next. With Code Mode on, Claude writes a piece of JavaScript that makes the tool calls, and Claude Code runs that code in your session. One piece of code can run commands in parallel, feed one result into the next call, and return only the part of the output Claude needs to read.",
        },
        {
          kind: "paragraph",
          text: "This is the example from the docs. Asked to raise a retry limit, Claude finds the file, edits it and runs the tests in one step, and the last line returns the file's path and the test output:",
        },
        {
          kind: "code",
          label: "Code Mode script from the docs",
          code: [
            'const files = await $`rg -l "function retryPolicy" src`.text();',
            'const target = files.trim().split("\\n")[0];',
            'await edit(target, "maxAttempts: 3", "maxAttempts: 5");',
            "({ edited: target, tests: $`npm test -- retryPolicy`.nothrow() });",
          ].join("\n"),
        },
        {
          kind: "paragraph",
          text: "In the conversation you see the tool calls, such as the edit's diff, and not the code. Press `Ctrl+O` to open the transcript viewer, where each piece of code is a collapsed Code row you can expand.",
        },
      ],
      sources: [SOURCES.codeMode, SOURCES.changelog],
    },
    {
      id: "when-to-use-it",
      title: "When it helps, and what you give up",
      blocks: [
        { kind: "paragraph", text: "The docs suggest Code Mode for tasks that take many related tool calls:" },
        {
          kind: "list",
          items: [
            "A change that repeats across many files",
            "A search whose results need filtering before Claude reads them",
            "Several independent commands that can run at the same time",
          ],
        },
        { kind: "paragraph", text: "Check these limits before you turn it on:" },
        {
          kind: "list",
          items: [
            "You can resume a Code Mode session only in the terminal, with Code Mode on.",
            "In auto mode, the classifier reviews each piece of code, not each tool call inside it.",
            "Unless code runs in the background, you wait for it, and it stops after ten minutes.",
            "Remote Control, Claude in Chrome and computer use are not available.",
            "You can't move the session to the Desktop app or turn it into a background session, and `/fork` can't start a background copy.",
          ],
        },
      ],
      sources: [SOURCES.codeMode],
    },
    {
      id: "requirements",
      title: "What it needs",
      blocks: [
        {
          kind: "list",
          items: [
            "Claude Code v2.1.323 or later, on the native build. On Windows, Git for Windows must be installed.",
            "A Claude subscription or Console account. It does not work through a gateway, Amazon Bedrock, Claude Platform on AWS, Google Cloud's Agent Platform or Microsoft Foundry.",
            "An organization that doesn't use the HIPAA configuration or zero data retention.",
            "Claude Opus 5.5, Sonnet 5.5, Haiku 5.5 or Fable 5.2.",
            "An interactive `claude` session in a terminal. It doesn't work with `-p`, the Agent SDK, the VS Code panel, the Desktop app or cloud sessions.",
            "For agent teams, v2.1.326 or later. Teammates run in Code Mode in the in-process display mode and start without it in split panes.",
          ],
        },
        {
          kind: "callout",
          tone: "note",
          text: "The changelog for v2.1.331, dated November 23, 2026, says Code Mode support was added in terminal sessions on Amazon Bedrock, Google Cloud's Agent Platform, Microsoft Foundry and Claude Platform on AWS. When this article was checked on November 24, 2026, the Code Mode page still listed those providers as unsupported, so read the page and `/status` for your setup before you rely on it.",
        },
        {
          kind: "paragraph",
          text: "Some settings also keep it off, such as an API key helper or `DISABLE_TELEMETRY`. When Code Mode can't start, the session shows `Code Mode (experimental) isn't available` with the reason, and `/status` shows the same reason. Since v2.1.329 it can run with OpenTelemetry events and metrics on, and each tool call the code makes sends its own events. Tracing still keeps it off.",
        },
      ],
      sources: [SOURCES.codeMode, SOURCES.changelog],
    },
    {
      id: "turn-it-on",
      title: "Turn it on, and off",
      blocks: [
        {
          kind: "paragraph",
          text: "Run `claude --version` and update with `claude update` if you are below v2.1.323. Then set `CLAUDE_CODE_EXPERIMENTAL_CODE_MODE` to `1`, either for one session from your shell:",
        },
        { kind: "code", label: "Start one session with Code Mode on", code: "CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=1 claude" },
        { kind: "paragraph", text: "or for every new session, in your user settings:" },
        {
          kind: "code",
          filename: "~/.claude/settings.json",
          code: ['{', '  "env": {', '    "CLAUDE_CODE_EXPERIMENTAL_CODE_MODE": "1"', "  }", "}"].join("\n"),
        },
        {
          kind: "paragraph",
          text: "Claude Code ignores this variable in a project's settings files, so a repository you clone can't turn Code Mode on for you. Before your first Code Mode session it asks you to confirm. After you pick Yes, it restarts and shows `Code Mode (experimental) is on` near the top of the session.",
        },
        {
          kind: "callout",
          tone: "warning",
          text: "Keep the variable set to `1` when you run `claude --continue` or `claude --resume` on a Code Mode session. With Code Mode off, Claude Code refuses to resume it.",
        },
        {
          kind: "paragraph",
          text: "To turn it off, remove the variable or set it to `0`. A `0` in either your shell or your settings wins over a `1` in the other. An administrator can set it to `0` in managed settings so nobody in the organization can use Code Mode. Managed settings can't turn it on for users.",
        },
      ],
      sources: [SOURCES.codeMode],
    },
    {
      id: "permissions-and-hooks",
      title: "How permissions and hooks see the code",
      blocks: [
        {
          kind: "paragraph",
          text: "Each tool call in the code still goes through your `deny` and `ask` permission rules and your `PreToolUse` hooks, under the tool's usual name such as `Bash`. In the modes that ask, you are prompted for each call that would prompt you anyway. In auto mode, the classifier reviews the code before it runs. It doesn't see values computed at run time, such as a path taken from search output, so keep rules or hooks for calls you must control.",
        },
        {
          kind: "paragraph",
          text: "The tool that runs the code is called `REPL`. Add an `ask` rule for `REPL` to approve each piece of code before it starts, match `REPL` in a `PreToolUse` hook to read the JavaScript from `tool_input.code`, or match it in a `PostToolUse` hook to check or redact what the code returns with `updatedToolOutput`.",
        },
        {
          kind: "code",
          filename: "~/.claude/settings.json",
          code: ['{', '  "permissions": {', '    "ask": ["REPL"]', "  }", "}"].join("\n"),
        },
        {
          kind: "paragraph",
          text: "Two hook details change. A shell command can reach your hook in another form, for example a `git push` in a folder named `app` as `cd 'app' && git push`, so check each part of a command. And a `PreToolUse` hook that can't start, is killed or times out refuses the call even without `onFailure`. Since v2.1.328, `UserPromptSubmit` hooks no longer receive code output, so move any check of code output to a `PostToolUse` hook. [Hooks that block Claude's actions](/learn/articles/hooks-that-block-actions/) covers the rules outside Code Mode.",
        },
      ],
      sources: [SOURCES.codeMode, SOURCES.changelog],
    },
    {
      id: "long-running-code",
      title: "Long-running code",
      blocks: [
        {
          kind: "paragraph",
          text: "Claude either waits for code to finish, in which case the code stops after ten minutes, or lets it run in the background for up to two hours while you keep talking. Background code needs a session started in auto or `bypassPermissions` mode. Press `Esc` to stop code while Claude is responding. To stop background code later, open `/tasks`, select the task and press `x`, then check `/tasks` for subagents, shell commands and MCP calls the code started.",
        },
        {
          kind: "paragraph",
          text: "Since v2.1.328, time you spend at a permission prompt in Manual and `acceptEdits` modes no longer counts toward the ten minutes.",
        },
      ],
      sources: [SOURCES.codeMode, SOURCES.changelog],
    },
  ],
};

const THEMES: Article = {
  slug: THEMES_SLUG,
  title: "Custom themes for Claude Code Desktop",
  description:
    "A mod can now recolor the Claude Desktop app's Code tab and draw a backdrop behind the chat. What $.theme does, which versions it needs and how to undo it.",
  headline: "Custom themes: recolor the Desktop app and add a backdrop with a mod",
  publishedAt: "2026-11-20",
  updatedAt: "2026-11-20",
  checkedAgainstVersion: "2.1.329",
  relatedSlugs: [CODE_MODE_SLUG, BLOCKING_HOOKS_SLUG],
  sections: [
    {
      id: "what-changed",
      title: "Themes are mods",
      blocks: [
        {
          kind: "paragraph",
          text: "A theme is a mod that calls `$.theme.set`. It can pass `colors`, which recolor the Desktop app's Code tab in light and dark mode, and a `backdrop`, which the Desktop or mobile app draws behind the conversation. `$.theme.clear()` takes both off. Claude Code in the terminal keeps its own colors and draws no backdrop.",
        },
        { kind: "paragraph", text: "The pieces arrived across three releases:" },
        {
          kind: "list",
          items: [
            "v2.1.319: `$.theme.set` and `$.theme.clear` replace `$.ui.backdrop`, which this release removed.",
            "v2.1.323: the backdrop takes a `scene` name and a top-level `overrideColorScheme`. Before it, the fields were `id` and `backdrop.colorScheme`.",
            "v2.1.324: colors in the Code tab. Check the Claude Code version shown in the Code tab, not your terminal's.",
          ],
        },
      ],
      sources: [SOURCES.modsInterface, SOURCES.modsReference],
    },
    {
      id: "ask-claude",
      title: "Ask Claude for a colors mod",
      blocks: [
        {
          kind: "paragraph",
          text: "The quickest way is to describe the colors. Start a local session in the Code tab and enter a prompt such as `make a mod that makes the app cream in light mode and dark brown in dark mode`. Claude writes the mod's files and asks you about them and about hot reloading. The Code tab changes color when the mod loads, and you can tell Claude what to adjust.",
        },
      ],
      sources: [SOURCES.modsInterface],
    },
    {
      id: "write-a-colors-mod",
      title: "Write a colors mod yourself",
      blocks: [
        {
          kind: "paragraph",
          text: "`makeColors` builds a full theme from a few hex colors. Ask Claude in the Code tab to copy `make-colors.js` and `make-colors.d.ts` from its plugin-authoring skill into your mod's `hooks/` folder, add the usual `plugin.json` and `hooks.json`, then set the colors when the session starts. This is the docs' `paper` example:",
        },
        {
          kind: "code",
          filename: "~/.claude/skills/paper/hooks/register.js",
          code: [
            "import { makeColors } from './make-colors.js'",
            "",
            "const { theme } = makeColors({",
            "  label: 'Paper',",
            "  // surface-0 is the background, text-primary is the main text, and text-muted is the faint text",
            "  light: {",
            "    gray: { anchors: { 'surface-0': '#efe6d3', 'text-primary': '#2a241d', 'text-muted': '#6a5f50' } },",
            "  },",
            "  dark: {",
            "    gray: { anchors: { 'surface-0': '#1f1a15', 'text-primary': '#f0e7d7', 'text-muted': '#aca08d' } },",
            "  },",
            "})",
            "",
            "export function register(on) {",
            "  on('session.start', async ($, e, next) => {",
            "    await $.theme.set({ colors: theme })",
            "    return next(e)",
            "  })",
            "}",
          ].join("\n"),
        },
        {
          kind: "paragraph",
          text: "A mod under `~/.claude/skills/` loads when a session starts, so start a new local session in the Code tab to see it. With these values the background is cream in light mode and dark brown in dark mode.",
        },
      ],
      sources: [SOURCES.modsInterface],
    },
    {
      id: "add-a-backdrop",
      title: "Put a backdrop behind the conversation",
      blocks: [
        {
          kind: "paragraph",
          text: "A backdrop takes two parts: a `$.theme.set` call that names a scene, and a `ui.render` hook on the `Backdrop` render site that draws it. Neither a reload of the mod nor `--resume` keeps the backdrop, so set it in `session.start`. This example from the docs needs v2.1.323 or later and adds a `/plain` command that takes the backdrop off:",
        },
        {
          kind: "code",
          filename: "hooks/register.js",
          code: [
            "export function register(on) {",
            "  on('session.start', async ($, e, next) => {",
            "    await $.theme.set({ backdrop: { scene: 'night-sky' }, overrideColorScheme: 'dark' })",
            "    await $.command.register({ name: 'plain', description: 'Take the backdrop off' })",
            "    return next(e)",
            "  })",
            "  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {",
            "    // This hook runs for every mod's backdrop, and another mod can use the same scene",
            "    if (e.props.plugin !== $.plugin.name || e.props.scene !== 'night-sky') return next(e)",
            "    const { Box, Text } = $.ui.resolve(e)",
            "    return Box({ backgroundColor: 'blue', children: [Text({ children: ['Night sky'] })] })",
            "  })",
            "  on('command.run', { command: 'plain' }, async ($) => {",
            "    const cleared = await $.theme.clear()",
            "    return { text: cleared.reason }",
            "  })",
            "}",
          ].join("\n"),
        },
        {
          kind: "paragraph",
          text: "`$.theme.set` resolves with `isDrawn: true` when a connected Desktop or mobile app says it draws backdrops. Otherwise `isDrawn` is `false` and `reason` says why, which is what you get in the terminal.",
        },
      ],
      sources: [SOURCES.modsInterface, SOURCES.modsReference],
    },
    {
      id: "one-theme-per-session",
      title: "One theme per session",
      blocks: [
        {
          kind: "paragraph",
          text: "A session has one theme. Any mod that calls `$.theme.set` replaces the backdrop and colors another mod set, and any mod that calls `$.theme.clear()` removes them, whichever mod set them. So pass `colors` and `backdrop` in the same call, run one theme mod at a time, and call `$.theme.clear()` only when the user asks for it.",
        },
        {
          kind: "callout",
          tone: "note",
          text: "Updating an older mod: change `$.ui.backdrop({ id: 'your-backdrop' })` to a `$.theme.set` call, and `$.ui.backdrop(undefined)` to `$.theme.clear()`.",
        },
      ],
      sources: [SOURCES.modsInterface],
    },
    {
      id: "fix-or-remove",
      title: "When colors don't show, and how to remove them",
      blocks: [
        { kind: "paragraph", text: "If a mod's colors don't appear in the Code tab, the docs list these causes:" },
        {
          kind: "list",
          items: [
            "An old Desktop app: update it, restart it and start a new local session in the Code tab.",
            "The mod didn't load: compare its files and paths with the example above.",
            "A refused theme: ask Claude to run the mod's `makeColors` call, and fix any entry in its `problems` list that starts with `Desktop won't paint this theme`.",
            "Another mod called `$.theme.set` or `$.theme.clear()` after yours.",
          ],
        },
        {
          kind: "paragraph",
          text: "To remove a theme, turn the mod off first, because a mod that is still on can set its colors again: move its folder out of `~/.claude/skills/` or out of the mods folder Claude wrote it to, or disable its plugin from Manage plugins. Then start a new local session. If colors stay, open Settings from the Code tab, search for `code appearance` and select Remove colors.",
        },
      ],
      sources: [SOURCES.modsInterface],
    },
  ],
};

const BLOCKING_HOOKS: Article = {
  slug: BLOCKING_HOOKS_SLUG,
  title: "Hooks that block Claude's actions",
  description:
    "Exit code 2, onFailure block and a mod's tool.call deny: three ways to stop a Claude Code action, and how to make a policy hook fail closed instead of open.",
  headline: "Hooks that block Claude's actions, and fail closed",
  publishedAt: "2026-11-20",
  updatedAt: "2026-11-20",
  checkedAgainstVersion: "2.1.329",
  relatedSlugs: [CODE_MODE_SLUG, THEMES_SLUG],
  sections: [
    {
      id: "fail-open",
      title: "By default, a broken hook lets the action through",
      blocks: [
        {
          kind: "paragraph",
          text: "On most events, when a hook fails or times out, Claude Code still carries out the action. That is the right default for a formatter, and the wrong one for a policy hook: a wrong script path or a crash then lets every tool call through. Claude Code gives you three ways to block an action, and two ways to make sure a failing guard blocks too.",
        },
        {
          kind: "callout",
          tone: "note",
          text: "Anthropic's docs don't use the term \"action hooks\". This article covers the hooks that can stop an action, which is what the term usually means.",
        },
      ],
      sources: [SOURCES.hooksReference],
    },
    {
      id: "exit-code-2",
      title: "Block on purpose: exit code 2",
      blocks: [
        {
          kind: "paragraph",
          text: "A `command` hook blocks by exiting with code 2. On a `PreToolUse` hook that blocks the tool call, and on `UserPromptSubmit` it blocks the prompt. Your stderr is the reason. On `PreToolUse`, a call blocked with exit 2 stays blocked even if the hook also prints JSON that allows it.",
        },
        {
          kind: "paragraph",
          text: "Exit code 1 does not block. Without valid JSON output it is a non-blocking error, even though 1 is the usual Unix failure code. If a hook enforces a policy, exit 2. When your script calls another check, pass the check's exit code on, for example with `|| exit $?`, or the hook exits with its last line's code.",
        },
        {
          kind: "paragraph",
          text: "Not every event can be blocked. `PermissionRequest` ignores exit 2, so deny through its `decision` object instead. On `Stop`, `SubagentStop`, `TaskCompleted` and `TeammateIdle`, exit 2 sends Claude back to work rather than refusing anything.",
        },
      ],
      sources: [SOURCES.hooksReference],
    },
    {
      id: "on-failure-block",
      title: "Fail closed: onFailure block",
      blocks: [
        {
          kind: "paragraph",
          text: "Set `\"onFailure\": \"block\"` on a `command`, `http` or `mcp_tool` hook, and a failure does what exit code 2 does on that event, except on `PermissionRequest`, where it denies the request. It needs v2.1.295 or later, and v2.1.328 or later on `mcp_tool` hooks. This hook blocks every Bash command if its check script fails:",
        },
        {
          kind: "code",
          filename: ".claude/settings.json",
          code: [
            "{",
            '  "hooks": {',
            '    "PreToolUse": [',
            "      {",
            '        "matcher": "Bash",',
            '        "hooks": [',
            "          {",
            '            "type": "command",',
            '            "command": "node",',
            '            "args": ["${CLAUDE_PROJECT_DIR}/.claude/hooks/check-command.js"],',
            '            "onFailure": "block"',
            "          }",
            "        ]",
            "      }",
            "    ]",
            "  }",
            "}",
          ].join("\n"),
        },
        {
          kind: "paragraph",
          text: "To test it, leave `check-command.js` missing and ask Claude to run `ls`. The call is blocked with `failed; blocking because onFailure is \"block\"`. Without the field, the same missing script is a non-blocking error and `ls` runs. These count as a failure:",
        },
        {
          kind: "list",
          items: [
            "A command hook that can't start, or exits with a code other than 0 or 2, even if it printed JSON that allows the action",
            "An HTTP hook whose connection fails or whose status isn't 2xx",
            "An `mcp_tool` hook whose server isn't connected or whose tool returns an error",
            "A hook that reaches its `timeout`",
            "Output that can't be parsed or fails schema validation",
          ],
        },
        {
          kind: "paragraph",
          text: "The field has no effect on `Stop`, `SubagentStop`, `TaskCompleted` and `TeammateIdle` hooks, or on command hooks that run with `async` or `asyncRewake`. Code Mode handles `PreToolUse` failures differently: a hook that can't start, is killed or times out refuses the call there even without the field. See [Code Mode in Claude Code](/learn/articles/code-mode/).",
        },
      ],
      sources: [SOURCES.hooksReference, SOURCES.changelog, SOURCES.codeMode],
    },
    {
      id: "mods",
      title: "Block from a mod: tool.call and .catch",
      blocks: [
        {
          kind: "paragraph",
          text: "A mod's `tool.call` hook sees each tool Claude is about to use, including subagent and MCP calls. It refuses a call by returning `{ deny }` without calling `next`, and Claude reads the deny text as the tool's result, so write it as an instruction. Like a classic hook, a mod hook that throws or times out is skipped and the call goes on. Chain a `.catch` handler onto the registration to make it fail closed:",
        },
        {
          kind: "code",
          filename: "hooks/register.js",
          code: [
            "on('tool.call', { tool: 'Bash' }, guard).catch(async ($, e, next) => {",
            "  // guard had already called next, so return what came back",
            "  if (next.called) return next(e)",
            "  // next.error.kind says why the handler was asked, such as 'throw' or 'timeout'",
            "  return { deny: 'The command guard failed, so this command was not run: ' + next.error.kind }",
            "})",
          ].join("\n"),
        },
        {
          kind: "paragraph",
          text: "The handler has a shorter time limit of its own, and if it fails too, the hook is skipped as if it had no handler. Hooks in managed settings run before any mod's `tool.call` hook, and when one blocks the call, no mod hook runs for it.",
        },
      ],
      sources: [SOURCES.modsEvents],
    },
    {
      id: "which-to-use",
      title: "Which one to use",
      blocks: [
        {
          kind: "list",
          items: [
            "For a fixed command or path, use a permission rule such as `Bash(npm test)`. It takes no code.",
            "For a decision that needs logic, use a `PreToolUse` hook that exits 2, and add `\"onFailure\": \"block\"` so a broken hook can't wave calls through.",
            "To ask the user first, use a mod: a `tool.call` hook can wait on `$.ui.ask` and refuse when nobody answers.",
            "For a decision that depends on the moment, such as the current Git branch, the mods docs point to the `tool.check` event.",
          ],
        },
      ],
      sources: [SOURCES.modsEvents, SOURCES.hooksReference],
    },
  ],
};

const EASEL: Article = {
  slug: EASEL_SLUG,
  title: "easel: the built-in charts mod",
  description:
    "easel is a built-in Claude Code mod that draws charts for Claude and under MCP metrics results. What it needs, where it runs, and how to turn it off.",
  headline: "easel: the built-in mod that draws charts in Claude Code",
  publishedAt: "2026-11-21",
  updatedAt: "2026-11-21",
  checkedAgainstVersion: "2.1.330",
  relatedSlugs: [CODE_MODE_SLUG, THEMES_SLUG],
  sections: [
    {
      id: "what-it-is",
      title: "What easel is",
      blocks: [
        {
          kind: "paragraph",
          text: "The Claude Code changelog for v2.1.330, dated November 20, 2026, lists easel as a new built-in mod that draws charts when asked and under MCP metrics results. In `/plugin` it appears as `cc-plugin-easel`.",
        },
        {
          kind: "paragraph",
          text: "Anthropic's mods overview describes two behaviors: it gives Claude a tool for drawing charts, and it draws a chart automatically under an MCP result that comes in a supported time-series format, such as a Prometheus range query result.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsOverview],
    },
    {
      id: "requirements",
      title: "What it needs",
      blocks: [
        {
          kind: "list",
          items: [
            "Sign-in: a claude.ai subscription. The changelog names Pro and Max, and Team and Enterprise where available.",
            "Version: Claude Code v2.1.321 or later. Team and Enterprise require v2.1.326 or later.",
            "Platform: macOS or Linux outside WSL.",
          ],
        },
        {
          kind: "paragraph",
          text: "If `cc-plugin-easel` isn't listed in `/plugin`, check these three first. The docs list them as the requirements to check when the mod is missing.",
        },
      ],
      sources: [SOURCES.modsOverview, SOURCES.changelog],
    },
    {
      id: "turn-off",
      title: "Turn it off",
      blocks: [
        {
          kind: "paragraph",
          text: "To disable the mod, use `/plugin`. To stop only the automatic charts, turn off the Auto charts setting in `/config`. The changelog says the same for automatic charts: turn them off in `/config`.",
        },
        {
          kind: "paragraph",
          text: "Settings and flags that stop installed mods, such as `disableAllHooks`, `--bare` and `--safe-mode`, don't stop built-in mods.",
        },
      ],
      sources: [SOURCES.modsOverview, SOURCES.changelog],
    },
    {
      id: "policy",
      title: "MCP allowlists and denylists",
      blocks: [
        {
          kind: "paragraph",
          text: "The chart tool is built in, and v2.1.330 fixed a warning, \"MCP server blocked by enterprise policy: easel\", that showed at every start when an MCP allowlist or denylist excluded it. Per the changelog, the tool stays blocked in that case, and only the warning went away.",
        },
        {
          kind: "paragraph",
          text: "The same release fixed the built-in chart tool failing when Claude called it in [Code Mode](/learn/articles/code-mode/), which is experimental.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const CLAUDE_SHIP: Article = {
  slug: CLAUDE_SHIP_SLUG,
  title: "Claude Ship: review, fix and approve PRs",
  description:
    "Claude Ship adds three GitHub pull request agents: Code Review, PR Steward and Claude Approvals. What each does, what it needs, and the separate /ship command.",
  headline: "Claude Ship: agents that review, fix and approve GitHub pull requests",
  publishedAt: "2026-11-24",
  updatedAt: "2026-11-24",
  checkedAgainstVersion: "2.1.331",
  relatedSlugs: [BLOCKING_HOOKS_SLUG, CODE_MODE_SLUG],
  sections: [
    {
      id: "what-it-is",
      title: "What Claude Ship is",
      blocks: [
        {
          kind: "paragraph",
          text: "Claude Ship is a set of agents for a team's GitHub pull requests. Anthropic's docs name three, and each one has its own job:",
        },
        {
          kind: "list",
          items: [
            "Code Review reads a change alongside the surrounding code and posts its findings as inline comments, ranked by severity. It is generally available.",
            "PR Steward works on failing checks, merge conflicts and review comments, and pushes commits with its fixes. It is in public beta.",
            "Claude Approvals is a pull request check that reports who still has to approve, following a policy file you write. It is in public beta.",
          ],
        },
        {
          kind: "paragraph",
          text: "Together they can take a pull request through review, fixes and an approval decision. Your settings and GitHub branch rules still decide what merges. Separately, the `/ship` and `/steward` commands do similar work from your own Claude Code session, on one pull request at a time.",
        },
        {
          kind: "callout",
          tone: "note",
          text: "The docs warn that Claude Ship uses AI and may miss bugs, security vulnerabilities or other issues. A review with no findings doesn't mean the code is error free or secure.",
        },
      ],
      sources: [SOURCES.claudeShip, SOURCES.codeReview, SOURCES.shipCommand],
    },
    {
      id: "ship-command",
      title: "/ship and /steward in your terminal",
      blocks: [
        {
          kind: "paragraph",
          text: "`/ship` opens a GitHub pull request for your change if the branch doesn't have one, reviews it with `/code-review`, and then starts a watch: Claude keeps checking the pull request from your session, works on failing checks, conflicts, reviewers' comments and its own findings, and pushes fixes. You merge it yourself. `/steward` skips the pull request and review steps and starts the watch on a pull request you already opened.",
        },
        {
          kind: "list",
          items: [
            "Claude Code v2.1.330 or later, run from the CLI in a terminal in your local clone. Cloud sessions don't have either command.",
            "The GitHub CLI 2.63 or later, signed in with `gh auth login`, and git 2.38 or later.",
            "A session that fetches feature flags: with `DISABLE_TELEMETRY` set or a third party provider, `/ship` isn't available.",
            "Auto mode if you want Claude to work unattended. In `bypassPermissions` mode no watch starts, and on native Windows no watch starts either.",
          ],
        },
        {
          kind: "paragraph",
          text: "Both commands run in your session, act under your `gh` and `git` sign-ins, and count against your own usage. Arguments include an effort level for the review (`/ship low`), a pull request number, `+botname` to also read that bot's comments, `stop` to end a watch and `terms` to show what Claude may do during one.",
        },
        {
          kind: "callout",
          tone: "warning",
          text: "`/ship` doesn't ask for confirmation. It can commit all your uncommitted changes, new files included, push and open the pull request after a few seconds unless you press `Esc`. Run `git status` first, and look inside your files for secrets: it only checks file names such as `.env`. In a public repository it doesn't commit uncommitted work for you.",
        },
      ],
      sources: [SOURCES.shipCommand, SOURCES.shipTroubleshooting],
    },
    {
      id: "watch-limits",
      title: "What a watch can and can't do",
      blocks: [
        {
          kind: "paragraph",
          text: "When Claude acts without a message from you, Claude Code blocks `gh` and `git` commands that merge or approve the pull request, turn on auto merge or force push. It also limits Claude to a short list of `gh` and `git` commands and refuses tools the watch doesn't need, such as connectors, `WebFetch` and `WebSearch`.",
        },
        {
          kind: "paragraph",
          text: "Those limits don't cover everything. If auto merge is already on, a fix Claude pushes can let GitHub merge. While Claude answers a message you type, the limits are off. And code from the base branch, from other people's pushes to your branch and from your own tests can run on your computer with your credentials, so the docs say to run a watch only where you trust everyone who can merge to the base branch or push to your branch.",
        },
        {
          kind: "paragraph",
          text: "A watch ends when the pull request is merged or closed, after seven days, when you press `Esc` or switch branch, or when the session ends. Type `/ship stop` to end one, and `/steward` to start it again. To keep repository instructions for watches, save `.claude/skills/steward/SKILL.md`; PR Steward reads the same file.",
        },
      ],
      sources: [SOURCES.shipCommand],
    },
    {
      id: "org-agents",
      title: "The agents your organization turns on",
      blocks: [
        {
          kind: "paragraph",
          text: "Code Review runs on Anthropic infrastructure with read only access to the repository, and doesn't build or run your code. Several agents look at the diff in parallel, a verification step drops false positives, and the rest are ranked and posted with a check run named Claude Code Review. Anyone with write access can comment `@claude review` to start one. Without the service, `/code-review` gives a review in your session on any plan.",
        },
        {
          kind: "paragraph",
          text: "PR Steward acts as the Claude GitHub App in a cloud session and bills your organization. By default it skips drafts, forks, pull requests opened by bots and authors without write access. To stop it on one pull request, remove the `claude-pr-steward-watching` label or comment `@claude stop`. It is designed not to approve or merge, so use branch protection to require the approvals you want.",
        },
        {
          kind: "paragraph",
          text: "Claude Approvals reads a policy in `.claude/approvals.yml`. This one, from the docs, asks for two people on every change, keeps Claude from approving, and starts in observe mode, where the check only shows what the policy would decide:",
        },
        {
          kind: "code",
          filename: ".claude/approvals.yml",
          code: [
            "version: 1",
            "mode: observe",
            "rules:",
            '  - purpose: "A change takes two people, and Claude doesn\'t approve."',
            '    paths: ["**"]',
            "    verdict: { claude: comments, seats: 2 }",
            "    advisory: [claude/code_review]",
          ].join("\n"),
        },
        {
          kind: "paragraph",
          text: "The check blocks a merge only where you make it a required check in GitHub. The author can fill a seat, a rule with `claude: approves` can approve a change nothing has reviewed, and a policy file can stop automatic Code Reviews unless a rule names `claude/code_review`, as the `advisory` line above does.",
        },
      ],
      sources: [SOURCES.codeReview, SOURCES.prSteward, SOURCES.approvals],
    },
    {
      id: "availability",
      title: "Who can use it, and what it costs",
      blocks: [
        {
          kind: "list",
          items: [
            "Plans: Claude organizations on Team and Enterprise plans, for repositories on GitHub. An Owner turns the agents on in Organization settings, under Claude Ship.",
            "Not available with Zero Data Retention, the HIPAA configuration or customer managed encryption keys. Approvals has further limits.",
            "Billing: each agent is billed by tokens through the organization's usage credits, separately from the plan's included usage. Turning usage credits off doesn't stop an agent that is on.",
            "PR Steward has no spend limit of its own until an Owner sets one.",
          ],
        },
        {
          kind: "paragraph",
          text: "The docs suggest turning on one agent at a time in one repository: Code Review first, then PR Steward set to Manual, so it starts only when someone with write access comments `@claude steward` or adds the `claude-pr-steward-watching` label, then Approvals in observe mode. To turn Claude Ship off, go the other way: Approvals before Code Review, because a policy can start billed reviews where Code Review is off. That leaves `/ship` and `/steward` on; an administrator turns them off with `skillOverrides` for `ship-local` and `steward` in managed settings.",
        },
      ],
      sources: [SOURCES.claudeShip, SOURCES.prStewardSetup, SOURCES.shipCommand],
    },
  ],
};

const MARKETPLACE_AUTOUPDATE: Article = {
  slug: MARKETPLACE_AUTOUPDATE_SLUG,
  title: "Marketplace auto-update default changes",
  description:
    "From November 30, 2026, plugin marketplaces in managed settings will auto-update by default. What changes, how to opt out, and what v2.1.331 adds.",
  headline: "Managed plugin marketplaces will auto-update by default from November 30, 2026",
  publishedAt: "2026-11-24",
  updatedAt: "2026-11-24",
  checkedAgainstVersion: "2.1.331",
  relatedSlugs: [CLAUDE_SHIP_SLUG, CODE_MODE_SLUG],
  sections: [
    {
      id: "what-changes",
      title: "What is changing",
      blocks: [
        {
          kind: "callout",
          tone: "warning",
          text: "This is a planned change, not something in the current release. The v2.1.331 changelog (November 23, 2026) says: in a future release, on or after November 30, 2026, plugin marketplaces in managed `extraKnownMarketplaces` will auto-update by default.",
        },
        {
          kind: "paragraph",
          text: "Today, Anthropic's docs say background auto-update is off for a marketplace by default. A user turns it on under Marketplaces in `/plugin`, or an administrator sets `\"autoUpdate\": true` on the marketplace's `extraKnownMarketplaces` entry in managed settings. Without auto-update, changes arrive when someone runs `/plugin marketplace update <name>` or `claude plugin update <plugin>@<name>`.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hostMarketplace],
    },
    {
      id: "opt-out",
      title: "How to opt a marketplace out",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog gives one instruction: set `\"autoUpdate\": false` on the entry. An administrator who wants to keep updates manual can add it to each managed entry before the date. The docs cover where the update policy lives under [Set update policy](https://code.claude.com/docs/en/plugins/org#set-update-policy).",
        },
        {
          kind: "code",
          filename: "managed-settings.json",
          label: "Opt one managed marketplace out (shape follows the docs; use your own source)",
          code: '{\n  "extraKnownMarketplaces": {\n    "your-marketplace": {\n      "source": { "source": "github", "repo": "your-org/your-marketplace" },\n      "autoUpdate": false\n    }\n  }\n}',
        },
      ],
      sources: [SOURCES.changelog, SOURCES.pluginsOrg],
    },
    {
      id: "private",
      title: "Private marketplaces",
      blocks: [
        {
          kind: "paragraph",
          text: "Background auto-update uses the git credentials already on the machine and never prompts. If a check finds new commits or can't reach the remote, Claude Code clones the marketplace again and replaces the checkout, and the existing checkout stays if that clone fails. Users can set `CLAUDE_CODE_PLUGIN_KEEP_MARKETPLACE_ON_FAILURE=1` to keep the checkout when a check can't reach or authenticate to the remote.",
        },
        {
          kind: "paragraph",
          text: "A user gets a new copy of a plugin only when its computed version changes, so a marketplace owner who bumps `version` on each release controls when an update takes effect.",
        },
      ],
      sources: [SOURCES.hostMarketplace],
    },
    {
      id: "also-in-2-1-331",
      title: "Also in v2.1.331: optionalDependencies",
      blocks: [
        {
          kind: "paragraph",
          text: "The same release added `optionalDependencies` to plugin manifests: plugins that install with the plugin listing them and can be disabled or uninstalled on their own. It also made the plugin auto-update notice name plugins that were newly installed as dependencies, separately from updated plugins.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const SKILL_SHELL_HOOK: Article = {
  slug: SKILL_SHELL_HOOK_SLUG,
  title: "The PreSkillShellCommand hook",
  description:
    "Claude Code v2.1.332 adds PreSkillShellCommand, a hook that can refuse the inline shell commands a skill runs as it loads. What it does and its limits.",
  headline: "PreSkillShellCommand lets a hook refuse a skill's inline shell commands (v2.1.332)",
  publishedAt: "2026-11-25",
  updatedAt: "2026-11-25",
  checkedAgainstVersion: "2.1.332",
  relatedSlugs: [BLOCKING_HOOKS_SLUG, MCP_SKILLS_SLUG],
  sections: [
    {
      id: "why",
      title: "Why a new event",
      blocks: [
        {
          kind: "paragraph",
          text: "A skill can run shell commands as it loads with the `!` placeholder syntax, and the output replaces the placeholder before Claude sees the skill. The skills docs say `PreToolUse` hooks do not fire for these injected commands. Claude Code v2.1.332 (November 25, 2026) added `PreSkillShellCommand`, a hook event that runs before such a command, so you can log it or block it.",
        },
        {
          kind: "callout",
          tone: "warning",
          text: "On v2.1.331 and older, a settings file that names this event opens a dialog at start. Upgrade before adding it to shared settings.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.skills],
    },
    {
      id: "how-it-works",
      title: "What the docs say it does",
      blocks: [
        {
          kind: "list",
          items: [
            "The hooks reference lists it as a blocking event that runs before a shell command in a loading skill.",
            "The matcher filters on the tool that runs the command: `Bash` or `PowerShell`.",
            "The `if` field is evaluated for this event, as it is for `PreToolUse`.",
            "Exit code 2 blocks the command, and the skill loads without its output.",
            "On Windows without Git Bash, only exit code 0 or 2 counts as the hook's verdict, and `\"onFailure\": \"continue\"` lets the command proceed on failure.",
          ],
        },
        {
          kind: "paragraph",
          text: "Read the hooks reference for the input fields and any JSON output; this article restates only what the pages state about matching and exit codes.",
        },
      ],
      sources: [SOURCES.hooksReference, SOURCES.changelog],
    },
    {
      id: "related-controls",
      title: "Other controls on injected commands",
      blocks: [
        {
          kind: "paragraph",
          text: "Setting `\"disableSkillShellExecution\": true` replaces each command with `[shell command execution disabled by policy]` instead of running it; bundled and managed skills are not affected. A failed command aborts the whole skill invocation, so a blocking hook means the skill does not load its output.",
        },
      ],
      sources: [SOURCES.skills],
    },
  ],
};

const MCP_SKILLS: Article = {
  slug: MCP_SKILLS_SLUG,
  title: "Skills from MCP servers (beta)",
  description:
    "Claude Code v2.1.332 lists skills served by MCP servers as server:skill in the slash menu. What is ignored, how permissions work and the reserved name.",
  headline: "MCP servers can provide skills, listed as server:skill (beta, v2.1.332)",
  publishedAt: "2026-11-25",
  updatedAt: "2026-11-25",
  checkedAgainstVersion: "2.1.332",
  relatedSlugs: [SKILL_SHELL_HOOK_SLUG, BLOCKING_HOOKS_SLUG],
  sections: [
    {
      id: "what",
      title: "What changed",
      blocks: [
        {
          kind: "callout",
          tone: "note",
          text: "The v2.1.332 changelog (November 25, 2026) calls this a beta: skills from MCP servers appear as `server:skill` in the `/` menu, while other skills keep their names.",
        },
        {
          kind: "paragraph",
          text: "The skills docs say using them requires Claude Code v2.1.331 or later, and that Claude reads a skill's supporting files from the server as MCP resources.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.skills],
    },
    {
      id: "limits",
      title: "What is ignored or not supported",
      blocks: [
        {
          kind: "list",
          items: [
            "Frontmatter fields `allowed-tools`, `disallowed-tools`, `hooks`, `model`, `effort`, `context`, `agent`, `background`, `shell`, `paths` and `metadata` are ignored.",
            "`!` commands do not run, `@` references are not attached, and `${CLAUDE_PROJECT_DIR}` and `${CLAUDE_SESSION_ID}` are not substituted.",
            "Claude gets no `allowed-tools` grant from such a skill.",
          ],
        },
      ],
      sources: [SOURCES.skills],
    },
    {
      id: "permissions",
      title: "Permissions and the reserved name",
      blocks: [
        {
          kind: "paragraph",
          text: "Set a permission rule for the skill's server instead of the skill: an `allow` rule for the skill's name does not skip its prompt. An MCP server named `anthropic-skills` connects and its tools work, but its prompts do not appear as commands, so rename the server in your MCP configuration to list them.",
        },
      ],
      sources: [SOURCES.skills],
    },
  ],
};

const V2_1_333_MODS: Article = {
  slug: V2_1_333_MODS_SLUG,
  title: "v2.1.333: mods and built-in plugins",
  description:
    "Claude Code v2.1.333 (November 30, 2026) adds a Built-in tab to /plugin and many mod APIs, and moves /compact output to a new door. What changed for mods.",
  headline: "Claude Code v2.1.333 for mod authors: built-in plugins, new APIs and a /compact change",
  publishedAt: "2026-12-01",
  updatedAt: "2026-12-01",
  checkedAgainstVersion: "2.1.333",
  relatedSlugs: [BLOCKING_HOOKS_SLUG, EASEL_SLUG],
  sections: [
    {
      id: "built-in-plugins",
      title: "Built-in plugins you can turn off",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.333 changelog (November 30, 2026) says `/plugin` gained a Built-in tab that lists built-in plugins by group. It also says `/stickers`, `/radio`, spinner tips and words, example prompts and the tab-title mark now depend on built-in plugins that you can turn off in `/plugin`.",
        },
      ],
      sources: [SOURCES.changelog],
    },
    {
      id: "breaking-compact",
      title: "A change that can break a mod: /compact",
      blocks: [
        {
          kind: "callout",
          tone: "warning",
          text: "The changelog says the output of `/compact` now reaches `session.append` through door `compaction`, and that mods that matched door `command` will break. If your mod reacts to compaction, check which door it matches.",
        },
      ],
      sources: [SOURCES.changelog],
    },
    {
      id: "new-apis",
      title: "New mod APIs and options",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog lists these additions for mods. It gives names only, so read the [mods reference](https://code.claude.com/docs/en/plugins/mods/reference) for signatures before relying on one; this article does not describe their behavior beyond the changelog.",
        },
        {
          kind: "list",
          items: [
            "`session.state` and `session.load` events, and `$.session.waitUntil`.",
            "`$.model.stream` and `$.http.stream`.",
            "Compare-and-set on `$.fs` and `$.store`.",
            "`ui.key`, and new options on `$.ui.toast` and `$.ui.open` such as `place`, `key`, `priority` and `wait`.",
            "`$.prompt.submit` accepts `wait: false`, which enters the prompt into the running turn.",
            "Mods can send records to OpenTelemetry as `claude_code.plugin_event`.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsReference],
    },
    {
      id: "validate",
      title: "Validation output",
      blocks: [
        {
          kind: "paragraph",
          text: "`claude plugin validate` gained a `Runs` list and, with `--json`, the names a mod registers.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const V2_1_334: Article = {
  slug: V2_1_334_SLUG,
  title: "v2.1.334: full panes and hook changes",
  description:
    "Claude Code v2.1.334 (December 1, 2026) lets a mod pane fill the terminal, changes managed PostToolUse rewrites and adds folder-level REVIEW.md to /code-review",
  headline: "Claude Code v2.1.334: full-size mod panes, a managed PostToolUse change and folder-level REVIEW.md",
  publishedAt: "2026-12-02",
  updatedAt: "2026-12-02",
  checkedAgainstVersion: "2.1.334",
  relatedSlugs: [V2_1_333_MODS_SLUG, BLOCKING_HOOKS_SLUG],
  sections: [
    {
      id: "full-panes",
      title: "A mod pane that fills the terminal",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.334 changelog (December 1, 2026) says a mod can now use `placement: \"full\"` and `Client` `autoFocus` so its pane fills the terminal in fullscreen mode until the user presses Esc, with its `Client` taking keys from the start. The mods docs describe the `dock` and `inline` placements; the changelog is the source for `full`, so check the [interface guide](https://code.claude.com/docs/en/plugins/mods/interface) for how it is documented before you rely on it.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsInterface],
    },
    {
      id: "post-tool-use",
      title: "Managed PostToolUse rewrites",
      blocks: [
        {
          kind: "callout",
          tone: "warning",
          text: "The changelog says that for managed `PostToolUse` hooks, when a tool can't use a rewrite, Claude now gets an error that says so. To keep the rewrite, return the tool's own output shape.",
        },
        {
          kind: "paragraph",
          text: "The hooks reference says `updatedToolOutput` replaces a tool's output and must match the tool's output shape. It also says `PostToolUse` hooks from managed settings can run after some failed calls, so write them to handle both.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
    {
      id: "review-md",
      title: "Folder-level REVIEW.md in /code-review",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, `/code-review` now supports folder-level `REVIEW.md`: local reviews also follow `REVIEW.md` files in folders above a committed change. The page for local reviews does not describe this yet, so treat the changelog line as the only statement of the behavior.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.codeReviewLocal],
    },
    {
      id: "pricing",
      title: "More model pricing keys",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog adds `cacheWrite5m`, `cacheWrite1h` and, for Haiku 5.5, `longPrompt` to `modelPricing`, and `cache_write_5m`, `cache_write_1h` and `long_prompt` to gateway `pricing.overrides`. It says the old keys still work.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const V2_1_335: Article = {
  slug: V2_1_335_SLUG,
  title: "v2.1.335: Interrupt hook and mod changes",
  description:
    "Claude Code v2.1.335 (December 3, 2026) adds an Interrupt hook event, lets mods call on() in session.start, and adds source and via to session.stop",
  headline: "Claude Code v2.1.335: an Interrupt hook event, on() inside session.start and more for mods and plugins",
  publishedAt: "2026-12-03",
  updatedAt: "2026-12-03",
  checkedAgainstVersion: "2.1.335",
  relatedSlugs: [V2_1_334_SLUG, BLOCKING_HOOKS_SLUG],
  sections: [
    {
      id: "interrupt-hook",
      title: "A new Interrupt hook event",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.335 changelog (December 3, 2026) says Claude Code added an `Interrupt` hook event. It fires when a turn is interrupted and says whether a person, another session or the system stopped it. The hooks reference does not list this event yet, so the changelog is the only source for it; check the [hooks reference](https://code.claude.com/docs/en/hooks) for the input fields before you write a hook against it.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
    {
      id: "mod-events",
      title: "Mod changes: on() and session.stop",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, a mod can now call `on()` inside its `session.start` hook, so it can register hooks based on a fetch or an MCP call. It also says the `session.stop` mod event now carries `source` and `via`, which tell you who sent the Stop and how it arrived.",
        },
        {
          kind: "paragraph",
          text: "The mods events guide says registering `session.start` twice without a matcher makes the module fail to load, so keep everything your mod does at session start in one hook. The guide does not yet describe the new behavior.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsEvents],
    },
    {
      id: "plugins",
      title: "Plugins: cloud sessions and organization flags",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog adds support for cloud sessions loading the plugins and mods in a repository's `.claude/skills`. It warns that a hook that reaches out of its plugin's folder with `../` fails there and can block shell commands. It also adds `requiredByOrganization` to `claude plugin list --json` for plugins your organization requires.",
        },
        {
          kind: "callout",
          tone: "warning",
          text: "If a plugin hook uses `../` to reach files outside the plugin folder, the changelog says it fails in cloud sessions and can block shell commands.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.pluginsOrg],
    },
  ],
};

const V2_1_336: Article = {
  slug: V2_1_336_SLUG,
  title: "v2.1.336: mod process API, plugin checks",
  description:
    "Claude Code v2.1.336 (December 3, 2026) adds $.process.open and view.isScrolledBack for mods, and a claude plugin validate warning for bin/ folders",
  headline: "Claude Code v2.1.336: $.process.open and view.isScrolledBack for mods, a bin/ warning in plugin validate",
  publishedAt: "2026-12-04",
  updatedAt: "2026-12-04",
  checkedAgainstVersion: "2.1.336",
  relatedSlugs: [V2_1_335_SLUG, V2_1_334_SLUG],
  sections: [
    {
      id: "mod-apis",
      title: "Two new mod APIs",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.336 changelog (December 3, 2026) lists two additions for mods: `$.process.open`, to hold a long-lived child process, and `view.isScrolledBack`, to tell when the fullscreen transcript is scrolled away from the bottom.",
        },
        {
          kind: "paragraph",
          text: "The mods reference does not describe either one yet, so the changelog is the only source. Check the [mods reference](https://code.claude.com/docs/en/plugins/mods/reference) for the exact signatures before you rely on them.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsReference],
    },
    {
      id: "plugin-validate",
      title: "claude plugin validate and bin/ folders",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, `claude plugin validate` now warns about a plugin that has files in its `bin/` folder, which the changelog says claude.ai refuses, and `--strict` now fails on such a plugin.",
        },
        {
          kind: "callout",
          tone: "warning",
          text: "If you publish a plugin with files in `bin/` and run `claude plugin validate --strict` in CI, expect it to fail from v2.1.336.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.pluginsOrg],
    },
    {
      id: "managed-settings",
      title: "Managed hooks and a status line",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog says Claude Code now applies hooks and a status line from settings managed in Anthropic's Enterprise Admin Console, including hooks already saved in the console. It also adds the `allowedAdminConsoleOrgUUIDs` managed setting, which applies an Enterprise Admin Console organization's settings after sign-in and, unlike `forceLoginOrgUUID`, still allows API keys and tokens.",
        },
        {
          kind: "paragraph",
          text: "It also says managed hooks, managed MCP servers and credential helpers no longer receive an `ANTHROPIC_BASE_URL` that an Enterprise Admin Console organization sets.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
  ],
};

const V2_1_337: Article = {
  slug: V2_1_337_SLUG,
  title: "v2.1.337: git installs, mod picture cards",
  description:
    "Claude Code v2.1.337 (December 4, 2026) adds /plugin install from a git address, picture cards and scrolling panes for mods, and a built_in hook field",
  headline: "Claude Code v2.1.337: /plugin install from a git address, picture cards and scrolling panes for mods",
  publishedAt: "2026-12-05",
  updatedAt: "2026-12-05",
  checkedAgainstVersion: "2.1.337",
  relatedSlugs: [V2_1_336_SLUG, V2_1_335_SLUG],
  sections: [
    {
      id: "plugin-install",
      title: "Install a plugin from a git address",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.337 changelog (December 4, 2026) says `/plugin install <git address>` now works in the terminal: you type or paste a `git@`, `https://` or `owner/repo` address to install a plugin and use it right away.",
        },
        {
          kind: "paragraph",
          text: "The changelog also says `claude plugin configure`, `claude plugin install --config` and `/plugin install` now refuse options for a plugin that your organization blocks, and that a plugin installed by `claude plugin install` in another terminal, or by a SessionStart hook, can be loaded by an open session without `/reload-plugins`.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.pluginsOrg],
    },
    {
      id: "mod-ui",
      title: "Mod interface additions",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, mods gain `overflowY=\"scroll\"` for a pane, unbound chords in `ui.key`, a spinner for a running `Progress`, and clickable file paths in a mod's Markdown. In the terminal, a `Button` can now hold `Box` and `Image` elements as one control, which the changelog calls picture cards.",
        },
        {
          kind: "paragraph",
          text: "It also lists pane improvements: tabs keep their scroll place, tabs that do not fit are counted (`+5 more`), and PgUp and PgDn scroll while a text field has focus. Check the [mods reference](https://code.claude.com/docs/en/plugins/mods/reference) for exact signatures, since the changelog is the only source for these additions.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsInterface, SOURCES.modsReference],
    },
    {
      id: "hooks",
      title: "A built_in field for MCP servers in hooks",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog says the MCP server details that hooks receive now include `built_in`. Claude Desktop sets it on its own servers, some of which run commands or control the computer. A hook that allows or blocks MCP tool calls can use it to tell those servers apart.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
    {
      id: "skills-background",
      title: "Run a skill in the background",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, Desktop, cloud and Remote Control sessions now offer \"Run in background\" for a running skill, except on third-party providers. Setting `background: false` in a skill's frontmatter keeps it in the conversation.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.skills],
    },
  ],
};

const V2_1_339: Article = {
  slug: V2_1_339_SLUG,
  title: "v2.1.339: model.complete, plugin changes",
  description:
    "Claude Code v2.1.339 (December 7, 2026) extends $.model.complete for mods, changes plugin installs and edits, and warns that auto mode's safety check is ending.",
  headline: "Claude Code v2.1.339: $.model.complete gains messages and from, plugin install and edit changes, and an auto mode warning",
  publishedAt: "2026-12-08",
  updatedAt: "2026-12-08",
  checkedAgainstVersion: "2.1.339",
  relatedSlugs: [V2_1_337_SLUG, V2_1_336_SLUG],
  sections: [
    {
      id: "model-complete",
      title: "More options for $.model.complete",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.339 changelog (December 7, 2026) says mods can now pass messages, tools and a `from` option to `$.model.complete` and `$.model.stream`. Per the changelog, `from` continues a conversation from its cached prefix.",
        },
        {
          kind: "paragraph",
          text: "The mods reference lists `maxTokens` for `$.model.complete` as 1024 by default, up to 64,000 or the model's output limit. The changelog also says a mod's own code now runs without a JIT, so heavy computation takes longer.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsReference],
    },
    {
      id: "plugins",
      title: "Plugin installs and edits",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, `/plugin install <name>@<marketplace>` now installs at user scope as soon as you type it, instead of opening the details screen. Open sessions load newly installed plugins on their own, without asking and without `/reload-plugins`.",
        },
        {
          kind: "paragraph",
          text: "Edits to a plugin loaded from a local marketplace folder now ask first in default and accept edits modes.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.pluginsOrg],
    },
    {
      id: "auto-mode-hooks",
      title: "Auto mode safety check and HTTP hooks",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog says Claude Code now warns that auto mode's built-in safety check is ending, in sessions that connect to Anthropic directly or through a gateway and do not get the server-side check that replaces it. A second warning describes what will change for hooks that edit tool input once that check ends. The changelog does not give a date, so read the warnings in your own sessions.",
        },
        {
          kind: "paragraph",
          text: "It also says HTTP hooks sent behind a company proxy with the Bash sandbox on now need each hook's host listed in `sandbox.network.allowedDomains`.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
    {
      id: "code-mode",
      title: "Code Mode additions",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, Remote Control, `/background` and `/fork` were added to Code Mode, and resuming a Code Mode session where Code Mode is off usually moves it to the ordinary tools for good. The Code Mode docs page still lists Remote Control and background sessions as unavailable, so check the [Code Mode page](https://code.claude.com/docs/en/code-mode) before relying on them. Code Mode is experimental.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.codeMode],
    },
  ],
};

const V2_1_340: Article = {
  slug: V2_1_340_SLUG,
  title: "v2.1.340: mv prompts, 64 KB skill limit",
  description:
    "Claude Code v2.1.340 (December 8, 2026): accept edits mode asks before every mv, frontmatter over 64 KB will not load, and self-hosted runners change.",
  headline: "Claude Code v2.1.340: mv prompts in accept edits mode, a 64 KB frontmatter limit and a self-hosted runner change",
  publishedAt: "2026-12-09",
  updatedAt: "2026-12-09",
  checkedAgainstVersion: "2.1.340",
  relatedSlugs: [V2_1_339_SLUG, V2_1_337_SLUG],
  sections: [
    {
      id: "mv-prompts",
      title: "Accept edits mode asks before mv",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.340 changelog (December 8, 2026) says accept edits mode now asks before every `mv`. Per the changelog, headless, background and scheduled runs need an allow rule such as `Bash(mv *)`, so check any unattended run that moves files.",
        },
        {
          kind: "paragraph",
          text: "It also says auto mode blocks browser and simulator actions from MCP servers, such as Playwright clicks, when its safety check flags them, even if a rule allows them.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.permissionModes, SOURCES.autoModeConfig],
    },
    {
      id: "frontmatter-limit",
      title: "Frontmatter over 64 KB will not load",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, skills, commands and agents from a project or plugin will not load if their frontmatter is over 64 KB, and `/status` names the file.",
        },
        {
          kind: "paragraph",
          text: "On Windows, the changelog says Bash commands now treat backslashes to match Git Bash, so check skills and instructions for commands with two consecutive backslashes.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.skills],
    },
    {
      id: "admin",
      title: "Admin and plugin changes",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog lists a `lockedEffortLevel` managed setting so admins can lock the effort level, and warnings when an organization-configured plugin cannot be installed. It also says most edits to a marketplace listing from third-party marketplaces reach users only with a new version or a reinstall.",
        },
        {
          kind: "paragraph",
          text: "Breaking, per the changelog: self-hosted runner sessions now use the cloud provider and sign-in command in `managed-settings.json`, so delete any you do not want before updating. The 2.1.340 entry lists no hook or mod API changes.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.managedSettings, SOURCES.hostMarketplace],
    },
  ],
};

const V2_1_341: Article = {
  slug: V2_1_341_SLUG,
  title: "v2.1.341: sandbox logins, header helper",
  description:
    "Claude Code v2.1.341 (December 9, 2026): sandboxed commands no longer read saved logins by default, plus customHeadersHelper and a Windows hook note.",
  headline: "Claude Code v2.1.341: sandboxed commands stop reading saved logins, customHeadersHelper and a Windows PreToolUse hook warning",
  publishedAt: "2026-12-10",
  updatedAt: "2026-12-10",
  checkedAgainstVersion: "2.1.341",
  relatedSlugs: [V2_1_340_SLUG, V2_1_339_SLUG],
  sections: [
    {
      id: "sandbox-logins",
      title: "Sandboxed commands skip saved logins",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.341 changelog (December 9, 2026) says sandboxed commands no longer read saved SSH, cloud and similar logins by default. Per the changelog, you can allow one with `sandbox.filesystem.allowRead`, or allow all of them by setting `sandbox.credentials.preset` to `\"none\"`. If a sandboxed command that used `~/.ssh` or `~/.aws` now fails, this is the first place to look.",
        },
        {
          kind: "paragraph",
          text: "For Claude Desktop admins, the changelog says hiding saved logins is paused in Desktop in most cases, and that keeping access means setting `sandbox.credentials.preset` to `\"none\"` in managed settings. The sandboxing page lists the hidden locations and the settings that control them.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.sandboxing, SOURCES.managedSettings],
    },
    {
      id: "windows-hook",
      title: "Windows: remove doubling PreToolUse hooks",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, on Windows, Bash now refuses most commands whose backslashes a `PreToolUse` hook doubled. It says to remove such a hook: since v2.1.340 it is not needed, and it can make `rm` delete the wrong files. If you wrote a hook to double backslashes for Git Bash, check it now.",
        },
        {
          kind: "paragraph",
          text: "The changelog also says Windows Bash commands now ask before they write, move or delete shortcuts (`.lnk`) and system files.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
    {
      id: "headers-and-prompts",
      title: "customHeadersHelper and other changes",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog lists `customHeadersHelper`, a setting for a command that adds HTTP headers to model requests, for gateways that need a short-lived token. It also lists faster `/compact`, auto-compact and `/rewind`, and faster plugin loading when you have many plugins.",
        },
        {
          kind: "paragraph",
          text: "Other changes the changelog lists: key hints in dialogs are now lower case, such as `enter to confirm`, so update any script that looks for the old text; MCP sign-in can be pinned to one port with `--callback-port`; and auto mode now tells Claude to stop only the programs it started, unless you ask it to stop another. The 2.1.341 entry lists no new mod API or hook event.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const V2_1_345: Article = {
  slug: V2_1_345_SLUG,
  title: "v2.1.345: hook model field, auto mode",
  description:
    "Claude Code v2.1.345 (December 10, 2026): hooks now receive model and context window size, auto mode ignores skill hook approvals, plus breaking changes.",
  headline: "Claude Code v2.1.345: hooks receive the model and context window size, auto mode stops trusting skill hook approvals",
  publishedAt: "2026-12-11",
  updatedAt: "2026-12-11",
  checkedAgainstVersion: "2.1.345",
  relatedSlugs: [V2_1_341_SLUG, V2_1_340_SLUG],
  sections: [
    {
      id: "hook-fields",
      title: "Hooks receive model and context size",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.345 changelog (December 10, 2026) says tool, permission and Stop hooks now receive `model` and `context_window.context_window_size`. If you write a hook that logs or limits work by model, the [hooks reference](https://code.claude.com/docs/en/hooks) lists the input each event gets.",
        },
        {
          kind: "paragraph",
          text: "The changelog also lists new OpenTelemetry data: `canonical_model`, per-request cost and context window size, and an event for plugins that fail to load.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference],
    },
    {
      id: "auto-mode",
      title: "Auto mode ignores skill hook approvals",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, auto mode now ignores approvals from skill, command and agent hooks. Settings hooks and plugin hooks can still approve. Sandboxed Bash is checked like any other command, so `sandbox.autoAllowBashIfSandboxed` no longer approves it in auto mode.",
        },
        {
          kind: "paragraph",
          text: "The changelog lists two new managed settings: `permissions.webFetchAllowRulesSkipAsk`, so allowed sites are fetched without asking, and `sandbox.allowManagedExcludedCommandsOnly`, so only admins can exclude commands from the sandbox.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.autoModeConfig, SOURCES.managedSettings],
    },
    {
      id: "breaking",
      title: "Breaking changes to check",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog marks as breaking, since 2.1.283, that managed `sandbox` settings with invalid values are no longer ignored: they can restrict commands or stop startup, and `claude doctor` lists most of them. For the self-hosted runner it lists custom `git` wrappers that block unknown commands, `--base-dir` edit limits on macOS and Linux, a `--hooks-dir` startup timeout of 60 seconds, and a wrapper's `--system-prompt` now adding to the server's prompt.",
        },
        {
          kind: "paragraph",
          text: "Also listed: `/release-notes` is now `/changelog` (the old name still works), and `claude login` and `claude logout` now point to `claude auth login` and `claude auth logout`. The 2.1.345 entry lists no new mod API or hook event.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.managedSettings, SOURCES.sandboxing],
    },
  ],
};

const V2_1_346: Article = {
  slug: V2_1_346_SLUG,
  title: "v2.1.346: sandbox, hook scripts, OTEL",
  description:
    "Claude Code v2.1.346 (December 11, 2026): auto mode checks hook script edits, a breaking Linux sandbox change, new sandbox and OpenTelemetry settings.",
  headline: "Claude Code v2.1.346: auto mode checks edits to hook scripts, the Linux sandbox uses your system bwrap and socat",
  publishedAt: "2026-12-12",
  updatedAt: "2026-12-12",
  checkedAgainstVersion: "2.1.346",
  relatedSlugs: [V2_1_345_SLUG, V2_1_341_SLUG],
  sections: [
    {
      id: "auto-mode-hook-scripts",
      title: "Auto mode checks hook script edits",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.346 changelog (December 11, 2026) says auto mode now checks Claude's edits to scripts that your `PreToolUse` and `PermissionRequest` hooks run. If a hook points at a script in your project, an edit to that script is now reviewed by auto mode. The [hooks reference](https://code.claude.com/docs/en/hooks) describes both events.",
        },
        {
          kind: "paragraph",
          text: "The changelog also says `claude -p` with text or JSON output now exits with status 1, not 0, when a skill or custom command cannot build its prompt, for example when its shell command fails. A script that wraps `claude -p` may now see a failure it did not see before.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference, SOURCES.autoModeConfig],
    },
    {
      id: "sandbox",
      title: "Sandbox changes, one of them breaking",
      blocks: [
        {
          kind: "paragraph",
          text: "On Linux, the changelog marks as breaking that the sandbox now starts your system's `bwrap` and `socat` even if other copies come first on `PATH`. Managed `sandbox.bwrapPath` and `sandbox.socatPath` pick other ones.",
        },
        {
          kind: "list",
          items: [
            "New on macOS: `sandbox.allowNewRepositories` lets sandboxed commands clone or create git repositories inside your project.",
            "On macOS and Linux the sandbox now keeps Claude Code's own program read-only. If your project installs Claude Code or the Agent SDK, run `npm ci` or update that package outside the sandbox.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.sandboxing, SOURCES.managedSettings],
    },
    {
      id: "telemetry-and-mcp",
      title: "OpenTelemetry, MCP and plugin changes",
      blocks: [
        {
          kind: "paragraph",
          text: "For OpenTelemetry, the changelog lists `OTEL_LOG_SYSTEM_PROMPTS` (custom and appended system prompts on trace spans, off by default), `error.type`, request settings and tool names on spans, and `OTEL_LOG_TOOL_DETAILS` now adding the names of the tools offered to the model. Failed turns now have the status error, so check dashboards and alerts that count it. Requests through an LLM gateway now carry `cc_entrypoint` in `metadata.user_id`; `CLAUDE_CODE_ATTRIBUTION_HEADER=0` leaves it out.",
        },
        {
          kind: "paragraph",
          text: "Also listed: `claude mcp get` now shows `[REDACTED]` for secret header and environment values, so scripts that read them get that text; results of background MCP tools over 50,000 characters are saved to a file, and a tool can raise the limit with `anthropic/maxResultSizeChars`; and `claude plugin validate` now reports files in a plugin's `bin/` folder as a note, so `--strict` no longer fails on them. The 2.1.346 entry lists no new mod API or hook event.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const V2_1_347: Article = {
  slug: V2_1_347_SLUG,
  title: "v2.1.347: rm guard, xargs rules, TLS",
  description:
    "Claude Code v2.1.347 (December 14, 2026): a guard against rm on system folders, breaking xargs, TLS and CLAUDE_CONFIG_DIR changes, and /eval-builder.",
  headline: "Claude Code v2.1.347: rm is refused on your home folder, Bash allow rules stop covering xargs, and CLAUDE_CONFIG_DIR changes what loads",
  publishedAt: "2026-12-15",
  updatedAt: "2026-12-15",
  checkedAgainstVersion: "2.1.347",
  relatedSlugs: [V2_1_346_SLUG, V2_1_345_SLUG],
  sections: [
    {
      id: "breaking",
      title: "Breaking changes to check",
      blocks: [
        {
          kind: "paragraph",
          text: "The v2.1.347 changelog (December 14, 2026) marks several changes as breaking. When `CLAUDE_CONFIG_DIR` is set, instructions in `~/.claude` stop loading; to keep them, add `@~/.claude/CLAUDE.md` to the new folder's `CLAUDE.md` and link its `rules` to `~/.claude/rules`.",
        },
        {
          kind: "list",
          items: [
            "Bash allow rules such as `Bash(rm *)` and `Bash(sed *)` no longer cover those commands when `xargs` runs them. They now ask, or are refused in `claude -p`.",
            "TLS refuses trusted root and intermediate certificates that are not marked as certificate authorities, or are limited to another use. Reissue them and remove old copies.",
            "Agent SDK apps and Claude Code GitHub Actions: read-only Bash commands that use shell syntax, such as `$` or brackets, now need the app's permission or a `Bash` allow rule.",
            "Self-hosted runner: sessions with `--nested-model-access` and server-managed settings refuse an older Claude Code started inside them.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.permissionModes],
    },
    {
      id: "rm-check",
      title: "A check on rm",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the changelog, on macOS, Linux and WSL Claude Code now refuses `rm` on your home folder, the whole disk or a top-level system folder, even inside a script. It does not apply on self-hosted runners or with a temporary config folder, and Bazel 8 or earlier may need `--action_env=PATH=<your PATH>` and `--host_action_env=PATH=<your PATH>`.",
        },
        {
          kind: "paragraph",
          text: "The changelog also adds a prompt that offers to allow an action auto mode blocked, shown when Claude stops without it. In the terminal, `ctrl+x y` always allows it and `ctrl+x o` allows it once. See [Configure auto mode](https://code.claude.com/docs/en/auto-mode-config).",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.autoModeConfig],
    },
    {
      id: "code-review-skills-mods",
      title: "Code review, skills and mods",
      blocks: [
        {
          kind: "paragraph",
          text: "`/eval-builder` (beta on paid plans) tests `/code-review` against your past pull requests, to see whether a `REVIEW.md` change helps. `/code-review` with no target now reviews only the current branch of a Graphite or git-town stack; for everything, use `/code-review origin/main...HEAD plus uncommitted changes`. It also labels security and `REVIEW.md` findings, and the \"Important\" label is removed because any unlabeled finding is important.",
        },
        {
          kind: "paragraph",
          text: "Skills from MCP servers (beta) now work on Bedrock, Vertex, Foundry and other clouds, but not in `claude -p`, if an admin sets `disableDirectMcpSkills` to `false`. In skills and commands, `$N` written after one or two capitals, such as `ID$1`, now stays as written; use `$ARGUMENTS[1]` instead. For mods, routine lines such as loads and reloads stay out of the transcript, and failures still show. The 2.1.347 entry lists no new mod API or hook event.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.codeReviewLocal, SOURCES.skills, SOURCES.modsOverview],
    },
  ],
};

const V2_1_348: Article = {
  slug: V2_1_348_SLUG,
  title: "v2.1.348: prompt attachments, ui.offer",
  description:
    "Claude Code v2.1.348 (December 15, 2026): attachments in UserPromptSubmit hooks, ui.offer before prompt suggestions, and breaking runner git changes.",
  headline: "Claude Code v2.1.348: UserPromptSubmit hooks see attachments, mods can decline prompt suggestions, and self-hosted runners get breaking git changes",
  publishedAt: "2026-12-16",
  updatedAt: "2026-12-16",
  checkedAgainstVersion: "2.1.348",
  relatedSlugs: [V2_1_347_SLUG, V2_1_346_SLUG],
  sections: [
    {
      id: "hooks-and-mods",
      title: "Hooks and mods",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the v2.1.348 changelog (December 15, 2026), `UserPromptSubmit` hooks now get `attachments` in their input: the images and documents sent with the prompt, with a file path for each image. See the [Hooks reference](https://code.claude.com/docs/en/hooks).",
        },
        {
          kind: "paragraph",
          text: "For mods, `ui.offer` now also fires before a prompt suggestion is generated, so a mod can decline it. Match `place: \"toast\"` to hear only toasts.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference, SOURCES.modsEvents],
    },
    {
      id: "permissions-and-auto-mode",
      title: "Permissions and auto mode",
      blocks: [
        {
          kind: "paragraph",
          text: "The prompt shown after auto mode blocks a command now lets you allow commands with pipes or `&&` for the session, not just once. In `claude -p` and `dontAsk` mode, when a permission rule allows a program but not through `xargs`, Claude now runs the program directly instead of giving up. This follows the `xargs` change in [v2.1.347](/learn/articles/claude-code-2-1-347-rm-guard-xargs-tls/).",
        },
        {
          kind: "paragraph",
          text: "The changelog also lists fixes for auto mode blocking steps of a plan you had just approved, and for auto mode refusing the first edit to common project files such as `package.json` because your `PreToolUse` or `PermissionRequest` hooks mention them (a regression in 2.1.346). See [Choose a permission mode](https://code.claude.com/docs/en/permission-modes).",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.permissionModes],
    },
    {
      id: "other-changes",
      title: "Other changes to know",
      blocks: [
        {
          kind: "list",
          items: [
            "`/code-review` on Opus 5.5 and Fable below max effort now looks for missed bugs and hides minor findings; `--include-nits` or `--include-pre-existing` shows them.",
            "Auto memory: `MEMORY.md` is no longer presented to Claude as instructions it must follow exactly. Put strict rules in `CLAUDE.md`.",
            "With `CLAUDE_CODE_RESTORE_CONFIG_FROM_BACKUP` set, `claude -p` restores a damaged `~/.claude.json` from its newest good backup instead of exiting.",
            "In `claude -p` and piped runs, `!` shell lines in skills and commands that use piped arguments, beyond one plain word, are left for Claude to run. Pass arguments you trust in the prompt instead.",
            "OpenTelemetry cost, token and API request data now names third-party plugins and their skills when you are signed in to Claude. Set `OTEL_LOG_TOOL_DETAILS=0` to keep those names out.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.codeReviewLocal],
    },
    {
      id: "breaking",
      title: "Breaking changes for self-hosted runners",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog marks four self-hosted runner changes as breaking. Check them before you update:",
        },
        {
          kind: "list",
          items: [
            "`--nested-model-access` works as in 2.1.346: no nested model access under server-managed settings or Anthropic-managed git.",
            "Git reads without workspace trust skip most of a clone's filters, though not plain Git LFS. Diffs can fail or show false edits, and partial clones may need a full fetch.",
            "Those reads fail on a symlinked `.git/index` or `.git/objects` entry, and ask first for `git ls-remote`, after a prefix like `timeout` and on Windows.",
            "If you use your own `git` wrapper, it must allow `--exec-path`, `rev-parse` and `config`, and pass on `PATH` and `GIT_*` variables.",
          ],
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const V2_1_349: Article = {
  slug: V2_1_349_SLUG,
  title: "v2.1.349: MCP events, sandbox prompt",
  description:
    "Claude Code v2.1.349 (December 16, 2026): MCP event subscriptions in beta, a new sandbox network prompt, a higher subagent limit and breaking runner changes.",
  headline: "Claude Code v2.1.349: MCP event subscriptions in beta, a sandbox network prompt that fails at once, a higher subagent limit and breaking runner changes",
  publishedAt: "2026-12-17",
  updatedAt: "2026-12-17",
  checkedAgainstVersion: "2.1.351",
  relatedSlugs: [V2_1_348_SLUG, V2_1_346_SLUG],
  sections: [
    {
      id: "mcp-events",
      title: "MCP events and new settings",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the v2.1.349 changelog (December 16, 2026), Claude Code can subscribe to events from MCP servers, such as a finished build, as an opt-in beta on Pro, Max and Ultra. The MCP page says events are in public beta and may change, need a local interactive terminal session with Code Mode off, and are turned on by starting Claude Code with `CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1`. It also warns to subscribe only to servers you trust, because an event can carry text written to steer Claude. See [Connect Claude Code to tools via MCP](https://code.claude.com/docs/en/mcp).",
        },
        {
          kind: "paragraph",
          text: "The same release adds `CLAUDE_CODE_WEB_SEARCH_MODEL`, which picks the model that runs web searches and summarizes the results, and a built-in plugin named Claude Platform that searches the Claude API docs as you build. The changelog says it is on for Pro, Max and Ultra in interactive terminal sessions and can be turned off in `/plugin`. It also adds a sign-in prompt when an MCP server or a claude.ai connector asks for authentication during a tool call.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.mcp, SOURCES.envVars],
    },
    {
      id: "sandbox",
      title: "Sandbox changes",
      blocks: [
        {
          kind: "paragraph",
          text: "The sandbox's network prompt changed. A command to a site you have not allowed now fails at once, and a card asks after the turn. `Ctrl+X O` allows the site for this session, `Ctrl+X Y` always, and Claude retries. See [Sandboxing](https://code.claude.com/docs/en/sandboxing).",
        },
        {
          kind: "list",
          items: [
            "Sandboxed sessions on macOS and Linux now run shell startup files in an empty folder, so project-only aliases and functions do not load. Set `env` in settings for variables you need.",
            "Sandboxed sessions ask before a Bash command that sets a variable runs outside the sandbox, or refuse it in `claude -p`, if your shell reads a startup file such as `.zshenv` for every command.",
            "Sandbox paths that end in a space on macOS, Linux and WSL: `allowRead` and `allowWrite` open only that exact name, so remove stray spaces from them.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.sandboxing],
    },
    {
      id: "permissions-and-hooks",
      title: "Permissions, plugins and hooks",
      blocks: [
        {
          kind: "list",
          items: [
            "Claude's `git status`, `diff` and `log` now ask first, except in auto mode, where you trust only a folder inside the repository. Trust its top folder, or use `--add-dir ~` if it is your home.",
            "Commands with a long `sleep` now run instead of being blocked, on every provider, and move to the background at their timeout or when you send a message. `PostToolUse` hooks get little or no output from such a command. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` avoids this but turns off all background tasks.",
            "Interactive sessions stop loading uninstalled plugins from a project's `enabledPlugins` when its `extraKnownMarketplaces` are set up. Install them, or run `/reload-plugins`.",
            "Startup stops downloading a plugin from your own `enabledPlugins` when only the project declares its marketplace or the project sets custom environment variables. Run `claude plugin install`.",
            "The default limit on subagents running at once went from 20 to 64, or 32 with 4 GB of memory or less. Set `CLAUDE_CODE_MAX_CONCURRENT_SUBAGENTS` to choose another.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.envVars, SOURCES.hooksReference],
    },
    {
      id: "breaking",
      title: "Breaking change for self-hosted runners",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog marks one self-hosted runner change as breaking: sessions without workspace trust now ignore a repository's agent named like a built-in one, such as `Explore`, along with its tool and turn limits. Rename the agent if you rely on it. `--release-idle-session-min` also now releases a session that waits at a nested subagent's permission prompt, so save uncommitted changes in a `post-session` hook.",
        },
        {
          kind: "paragraph",
          text: "Versions 2.1.350 and 2.1.351 (both December 16, 2026) list only bug fixes and reliability improvements.",
        },
      ],
      sources: [SOURCES.changelog],
    },
  ],
};

const V2_1_352: Article = {
  slug: V2_1_352_SLUG,
  title: "v2.1.352: /code-review --stack, redirects",
  description:
    "Claude Code v2.1.352 (December 17, 2026): /code-review --stack, MCP parameter rules, pluginRedirects, localhost ports and breaking proxy and runner changes.",
  headline: "Claude Code v2.1.352: review stacked branches, rules on one MCP parameter, plugin redirects for organizations and breaking proxy and runner changes",
  publishedAt: "2026-12-18",
  updatedAt: "2026-12-18",
  checkedAgainstVersion: "2.1.352",
  relatedSlugs: [V2_1_349_SLUG, V2_1_348_SLUG],
  sections: [
    {
      id: "review-and-permissions",
      title: "Code review, permissions and plugins",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the v2.1.352 changelog (December 17, 2026), `/code-review --stack` reviews a branch and the branches it is stacked on in one run and groups findings by branch. With `--comment`, each finding goes to the pull request of its own branch. See [Review locally with /code-review](https://code.claude.com/docs/en/code-review-local).",
        },
        {
          kind: "list",
          items: [
            "Settings files accept deny and ask rules on one parameter of an MCP tool, for example `mcp__github__create_pull_request(repo:acme*)`.",
            "The `pluginRedirects` managed setting lets an organization move users from a plugin to a vetted copy in a marketplace it manages. The changelog says the enabled state and non-secret options carry over.",
            "Auto mode blocks a recursive delete that its safety check flags, even if an ask rule covers it. You can allow a blocked command once the rule's prompt opens.",
            "`claude plugin list --json` shows `${user_config.*}` placeholders for a plugin's `.mcpb` or `.dxt` server.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.codeReviewLocal, SOURCES.mcp, SOURCES.pluginsOrg, SOURCES.managedSettings],
    },
    {
      id: "sandbox-and-telemetry",
      title: "Sandbox, telemetry and diff",
      blocks: [
        {
          kind: "list",
          items: [
            "`sandbox.network.allowLocalPorts` lets sandboxed commands on macOS connect to specific localhost ports. See [Sandboxing](https://code.claude.com/docs/en/sandboxing).",
            "`OTEL_LOG_TOOL_NAMES` logs MCP, skill and plugin names, without tool inputs, in the `tool`, `skill_activated` and `plugin_loaded` OpenTelemetry events.",
            "`/diff` gains tabs for your session's repositories, including those added with `/add-dir`, and works in sessions started in a folder that holds several repositories.",
            "Fast mode (`/fast`) is available on Claude Models on Google Cloud (Anthropic managed), except in Claude Desktop, for Opus 5.5 and the newest Fable. It falls back to standard speed if refused.",
            "`PostToolUse` hooks see an empty success, with no output, for a command moved to the background. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS=1` avoids this but turns off all background tasks.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.sandboxing, SOURCES.envVars, SOURCES.hooksReference],
    },
    {
      id: "breaking",
      title: "Breaking changes and removals",
      blocks: [
        {
          kind: "paragraph",
          text: "The changelog marks these as breaking. Check them before you update:",
        },
        {
          kind: "list",
          items: [
            "The experimental `CLAUDE_CODE_ENABLE_XAA` sign-in for MCP servers is removed (`claude mcp xaa`, `--xaa`, `oauth.xaa` and `xaaIdp`). Those servers now use normal OAuth sign-in in `/mcp`.",
            "Pro, Max and Ultra sessions with custom certificate or TLS settings now send some model requests to paths under `/v1/messages/`. Proxy rules should match the `/v1/messages` prefix.",
            "On January 5, 2027 or later, all paid subscriptions behind a proxy or custom CA will send some requests to paths under `/v1/messages/`. Match the `/v1/messages` prefix now.",
            "Self-hosted runner log text changed: `may be severed` and `NOT reaching the child` are gone. Look for `WARNING` lines with `NOT delivered` or `never acked` and update your alerts.",
            "On a self-hosted runner, `EnterWorktree` with workspace trust refuses a submodule or a repository the session did not start with. Use `cd`, or add `--add-dir <path>` in your wrapper.",
          ],
        },
        {
          kind: "paragraph",
          text: "Versions 2.1.350 and 2.1.351 (both December 16, 2026) list only bug fixes and reliability improvements.",
        },
      ],
      sources: [SOURCES.changelog, SOURCES.mcp],
    },
  ],
};

const V2_1_353: Article = {
  slug: V2_1_353_SLUG,
  title: "v2.1.353: MCP skills GA, hook overrides",
  description:
    "Claude Code v2.1.353 (December 18, 2026): MCP skills generally available, user settings overriding project ones, mcp_tool hook failures and asApp mod calls.",
  headline: "Claude Code v2.1.353: skills from MCP servers are generally available, user settings override project hook switches and mcp_tool hooks can now block on failure",
  publishedAt: "2026-12-19",
  updatedAt: "2026-12-19",
  checkedAgainstVersion: "2.1.353",
  relatedSlugs: [V2_1_352_SLUG, MCP_SKILLS_SLUG],
  sections: [
    {
      id: "settings-and-hooks",
      title: "Settings, hooks and auto mode",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the v2.1.353 changelog (December 18, 2026), these changes affect how rules and hooks behave:",
        },
        {
          kind: "list",
          items: [
            "Skills from MCP servers are now generally available. They were in beta; see the related article on skills from MCP servers.",
            "`disableAllHooks`, `disableSkillShellExecution` and `\"skipWebFetchPreflight\": false` in user settings now override a project's `.claude/settings.json`, but not `settings.local.json`.",
            "`mcp_tool` hooks block the guarded action in some cases when their server connection is lost. Set `\"onFailure\": \"continue\"` on the hook to let the action proceed.",
            "Auto mode now sees the block rules from your settings (`permissions.deny`, `autoMode.soft_deny` and `autoMode.hard_deny`) on every provider. See [Configure auto mode](https://code.claude.com/docs/en/auto-mode-config).",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference, SOURCES.autoModeConfig, SOURCES.skills],
    },
    {
      id: "mods-and-cli",
      title: "Mods, CLI and installs",
      blocks: [
        {
          kind: "list",
          items: [
            "Mods: `$.mcp.call` takes an `{ asApp: true }` option for calling MCP tools marked app-only (`_meta.ui.visibility: [\"app\"]`), which stay hidden from the model. See the [Mods reference](https://code.claude.com/docs/en/plugins/mods/reference).",
            "`claude -p --output-format json` adds `earlier_results`, the answers of earlier turns when background work starts another turn.",
            "`ctrl+x d` denies a blocked site or command and moves on to the next prompt.",
            "`claude plugin disable --all` leaves built-in plugins that are on by default alone.",
            "From January 6, 2027, native installs stay on their current version if a release channel moves back to a release before 2.1.353. `claude install <version>` still installs a specific version.",
            "Claude Opus 4.1 retirement warnings: it retires on Bedrock on January 8, 2027 and was retired on Vertex on September 14, 2026. Use `/model` to switch.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modsReference],
    },
    {
      id: "breaking",
      title: "Breaking changes",
      blocks: [
        {
          kind: "list",
          items: [
            "Self-hosted runner: git reads without workspace trust now fail on a split index (`git update-index --no-split-index` undoes this) and refuse to search submodules.",
            "With `ANTHROPIC_AUTH_TOKEN` and a custom `ANTHROPIC_BASE_URL`, `x-api-key` is now set on requests only by `ANTHROPIC_API_KEY`, `apiKeyHelper` or a custom header. Set one if your proxy returns 401.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.envVars],
    },
  ],
};

const V2_1_354: Article = {
  slug: V2_1_354_SLUG,
  title: "v2.1.354: Opus 5.6 and Sonnet 5.6",
  description:
    "Claude Code v2.1.354 (December 21, 2026): Opus 5.6 and Sonnet 5.6 become defaults, effort resets to medium and mcp_tool hooks now retry.",
  headline: "Claude Code v2.1.354: Opus 5.6 and Sonnet 5.6 become the default models, effort restarts at medium and mcp_tool hooks retry instead of blocking",
  publishedAt: "2026-12-22",
  updatedAt: "2026-12-22",
  checkedAgainstVersion: "2.1.355",
  relatedSlugs: [V2_1_353_SLUG, V2_1_352_SLUG],
  sections: [
    {
      id: "models",
      title: "New default models",
      blocks: [
        {
          kind: "paragraph",
          text: "Per the v2.1.354 changelog (December 21, 2026), Claude Code added two models. v2.1.355 (December 22, 2026) lists only bug fixes and reliability improvements.",
        },
        {
          kind: "list",
          items: [
            "Claude Opus 5.6 (`claude-opus-5-6`) is now the default Opus model on most plans and providers, with 1M context at $4 and $20 per Mtok.",
            "Claude Sonnet 5.6 (`claude-sonnet-5-6`) is now the default Sonnet model on most plans and providers, with 1M context at $2 and $10 per Mtok.",
            "Opus 5.5 and Sonnet 5.5 picks saved to your account move to 5.6 (on Enterprise, once an admin allows it). Model IDs in settings stay. To go back, use `/model claude-opus-5-5`.",
            "Effort starts at medium on both 5.6 models. A level or auto-compact window saved for Opus 5.5 or Sonnet 5.5 does not carry over, so set it again with `/effort` or `/autocompact`.",
            "On Enterprise plans, both 5.6 models are off at first and an admin can turn them on. Until then the default stays on Opus 5.5.",
            "The default Opus now requires data retention, unless your organization is confirmed for zero data retention with it. To stay on Opus 5.5, set `ANTHROPIC_DEFAULT_OPUS_MODEL`.",
            "Fast mode is added for Opus 5.6 on Google Cloud's Agent Platform (Vertex) and Claude Models on Google Cloud (Anthropic managed). New sessions with fast mode on stay on Opus 5.5 where Opus 5.6 cannot run fast.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modelConfig, SOURCES.fastMode],
    },
    {
      id: "providers",
      title: "Providers and gateways",
      blocks: [
        {
          kind: "list",
          items: [
            "Opus 5.6 and Sonnet 5.6 are not yet available on Amazon Bedrock's Mantle endpoint (`bedrock-mantle`). Bedrock stays on an older Opus and Sonnet in the EU, Japan and Australia while they have no 5.6 profile.",
            "On Google Cloud's Agent Platform and most Bedrock regions, Opus and Sonnet moved to 5.6. With no quota, requests fail or hang, so set `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`.",
            "The default model on Microsoft Foundry is now Sonnet 5.6. Deploy `claude-sonnet-5-6`, or point `ANTHROPIC_DEFAULT_SONNET_MODEL` at a model you have deployed.",
            "The Claude apps gateway stays on the 5.5 models: `auto_include_builtin_models` leaves out the 5.6 models until an admin lists them under `models`.",
            "Self-hosted runner: without access or quota to the new defaults, sessions can fail, hang or switch model. Set both `ANTHROPIC_DEFAULT_OPUS_MODEL` and `ANTHROPIC_DEFAULT_SONNET_MODEL`.",
            "Breaking: on `sonnet`, Sonnet 5.6 gives an error if `CLAUDE_CODE_EXTRA_BODY` sets thinking to `disabled` or `between_tools`. Drop that setting, or pin Sonnet 5.5, which accepts `between_tools`.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.modelConfig, SOURCES.envVars],
    },
    {
      id: "hooks-and-sandbox",
      title: "Hooks, sandbox and plugins",
      blocks: [
        {
          kind: "list",
          items: [
            "`mcp_tool` hooks now retry, so they may run twice, instead of blocking when their server restarts or its connection keeps dropping. Set `\"onFailure\": \"block\"` to block if the retry fails. This changes the behavior described in the v2.1.353 article.",
            "`SubagentStop` hooks can no longer block structured output or read it in `last_assistant_message` (added in 2.1.353, reverted). Use a `PreToolUse` hook on `StructuredOutput`.",
            "Managed `PostToolUse` hooks: a failed tool call stays an error when they rewrite its output, so they cannot turn it into a success.",
            "New `sandbox.filesystem.ask` setting lists paths that sandboxed commands cannot open until you allow them on a prompt. See [Sandboxing](https://code.claude.com/docs/en/sandboxing).",
            "Plugins installed from npm need npm 7 or later. A wrapper around `npm` has to pass on `NODE_OPTIONS` and stay in the same folder.",
            "@-mentions leave out some symlinks that lead outside the project. To attach one, add a `Read` allow rule for the file it leads to.",
          ],
        },
      ],
      sources: [SOURCES.changelog, SOURCES.hooksReference, SOURCES.sandboxing, SOURCES.managedSettings],
    },
  ],
};

/** Every article, in no particular order: pages sort them with `sortArticlesByNewest`. */
export const ARTICLES: readonly Article[] = [CODE_MODE, THEMES, BLOCKING_HOOKS, EASEL, CLAUDE_SHIP, MARKETPLACE_AUTOUPDATE, SKILL_SHELL_HOOK, MCP_SKILLS, V2_1_333_MODS, V2_1_334, V2_1_335, V2_1_336, V2_1_337, V2_1_339, V2_1_340, V2_1_341, V2_1_345, V2_1_346, V2_1_347, V2_1_348, V2_1_349, V2_1_352, V2_1_353, V2_1_354];
