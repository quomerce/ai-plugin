# Quomerce for AI agents

Your AI assistant watches real shoppers on your shop, tries the shop itself, and writes an audit as
a Quomerce report you can hand to your team: **how shoppers find their way** (navigation), **why
they open a product and do not add it to the cart** (product pages), **where shoppers who meant
to buy are lost on the way to the order** (the purchase path), **what stops them between the cart and
the order** (checkout), or **all of it in one report** (full audit).

It connects your assistant to [Quomerce](https://www.quomerce.com), which records what visitors do on
your shop: every visit as a story and a replay, the checkout, errors and orders. The assistant reads
your data (read-only), picks the recordings worth watching, looks at what shoppers saw, repeats their
steps on your live shop in a browser, and only then counts. You get a few findings you can watch for
yourself, each with what to change, not a page of numbers.

Works in Claude (Claude Code, Cowork, claude.ai), ChatGPT and Codex, Antigravity and Gemini CLI,
Cursor, GitHub Copilot, Grok, Devin and any other app that reads [Agent Skills](https://agentskills.io)
and connects to MCP servers. See [Install](#install).

## What you can ask

| Skill | Ask, for example | What it does |
|---|---|---|
| [`navigation-audit`](skills/navigation-audit/SKILL.md) | "Audit the navigation of myshop.com." "Why do people leave our category pages?" "Is our search any good on phones?" | Maps where shoppers come in and where they go next, reads the heatmaps of the main pages, watches recordings, reads the menu, search, lists and product page on a phone, and writes the changes that help shoppers find what they came for. |
| [`product-page-audit`](skills/product-page-audit/SKILL.md) | "Audit our product pages." "Why do people look at products and not add them to the cart?" "Why does this product not sell?" | Finds the products viewed most and added least, presses of the buy button that added nothing, sold-out pages and the questions shoppers leave the page to answer (delivery, returns, sizes), reads the heatmaps, watches recordings and checks the pages on a phone. |
| [`purchase-path-audit`](skills/purchase-path-audit/SKILL.md) | "Where does our funnel leak?" "Why do people not finish buying?" "Audit our buying process." | Follows shoppers from a product page through the cart, checkout and payment to the order, finds the steps that lose the most, watches the ones who stopped, and walks the same way on your shop as a guest, stopping before the order. |
| [`checkout-audit`](skills/checkout-audit/SKILL.md) | "Audit our checkout in depth." "Which field of the checkout form loses people?" "Is BLIK working?" "Why do people leave at delivery?" | Goes deeper than the purchase path from the cart on: every field of the form, every delivery and payment method, every message the cart and checkout show, the thank-you page. Watches the shoppers who stopped at each and tries every method on your shop up to the payment page. |
| [`full-audit`](skills/full-audit/SKILL.md) | "Do a full audit of myshop.com." "Audit the whole shop." "Everything that stops people from buying, in one report." | Runs the navigation, product page and checkout audits together and writes one report that follows shoppers from the first page to the order: each problem once, ranked across the whole shop, with one plan. Takes the longest; works best in an app with subagents. |
| [`data-query`](skills/data-query/SKILL.md) | "How many orders came from phones last week?" "At what hours do people buy?" "How long do buyers take to decide?" | Answers a quick question with a figure: from Quomerce's own tools where one fits, otherwise with a query over your shop's data, and says the period and what was counted. No report. |

Each audit writes a report in the Quomerce design: the top changes in order, the evidence for each
(counted in your data, seen in recordings, tried on your shop), and a plan sorted by complexity
(easy, medium, complex). One HTML file. Ask for one part ("is our size choice
clear?", "why do people leave at delivery?") and you get the same report about that part.

## How it works

Every audit follows the same loop:

1. **Map** the part of the shop it audits in Quomerce: how many shoppers reach each step, where they
   go next, the heatmaps, shoppers who clearly wanted to buy and did not, errors that cost orders.
2. **Read the shop** in a browser as a shopper, on a phone first, with a list of what to check.
3. **Watch** two or three recordings per lead: the visit as text, then screenshots of the moment it
   went wrong.
4. **Count** only then, with one number and its base ("38 of 410 shoppers who reached checkout").
5. **Write** four to seven findings, each one something you can watch, with what to change.

Only real friction counts: something that made buying harder or stopped it. Taste is not a finding,
and neither is page speed.

The assistant never places an order or pays on your shop, never types real personal data, and stops
at a captcha. Its test visits are bots to Quomerce, so they never show up in your figures.

## Install

You need a Quomerce account with at least one tracked website: sign up at
https://www.quomerce.com. The first time the assistant uses Quomerce, you sign in with your Quomerce
account (OAuth). It sees only the shops your account belongs to, and can only read.

The skills and the Quomerce connection install together as a plugin where your app has plugins.
Where it does not, add the skills and the connection separately ([any other app](#any-other-app)).

### Claude Code

```
/plugin marketplace add quomerce/ai-plugin
/plugin install quomerce@quomerce
```

Then run `/mcp` and sign in to `quomerce`.

### Claude (claude.ai, desktop, Cowork)

**Customize → Plugins**, add the marketplace `quomerce/ai-plugin` from GitHub, install **Quomerce**,
then **Connect** it on the plugin's Connectors tab. On Team and Enterprise plans an Owner adds it
first.

### Codex (CLI, IDE, ChatGPT desktop app)

```bash
codex plugin marketplace add quomerce/ai-plugin
```

Then install **Quomerce** from the plugin list. Codex asks you to sign in to Quomerce; if it does
not, run `codex mcp login quomerce`.

### ChatGPT

A workspace admin imports the plugin for everyone: **Plugins → Import marketplace**, with the GitHub
repository `quomerce/ai-plugin`. On your own, **Plugins → + → Add custom MCP server** with
`https://api.quomerce.com/mcp` connects Quomerce without the skills: ChatGPT still follows the
server's own short guide, but not the skills' full steps.

### Antigravity

```bash
agy plugin install https://github.com/quomerce/ai-plugin
```

Gemini CLI, where you still have it: `gemini extensions install https://github.com/quomerce/ai-plugin`.

### Cursor

Import the repository `https://github.com/quomerce/ai-plugin` as a plugin (a team admin can share
it), or use [any other app](#any-other-app).

### GitHub Copilot

```bash
copilot plugin install quomerce/ai-plugin
```

In VS Code: **Chat: Install Plugin from Source**, then `https://github.com/quomerce/ai-plugin`.

### Grok

Grok Build reads this repository as a Claude plugin:

```bash
grok plugin marketplace add quomerce/ai-plugin
grok plugin install quomerce --trust
```

On grok.com, add a custom connector with `https://api.quomerce.com/mcp`: the connection without the
skills.

### Devin

```bash
devin plugins install quomerce/ai-plugin
```

### Any other app

Add the skills with the [skills](https://github.com/vercel-labs/skills) installer, which knows where
each app keeps them:

```bash
npx skills add quomerce/ai-plugin
```

Then add the MCP server `https://api.quomerce.com/mcp` in your app's MCP settings, as a remote server
of type `http` (also called streamable HTTP). If the app cannot sign in with OAuth, create a token in
Quomerce under **Account settings → AI assistant access (MCP)** and send it as
`Authorization: Bearer qm_mcp_…`.

### A browser

Testing the live shop needs a browser tool. Many apps have one built in. Where yours does not, add
Microsoft's [Playwright MCP server](https://github.com/microsoft/playwright-mcp) (it runs on your
computer with Node.js 18 or newer):

```bash
npx @playwright/mcp@latest
```

Without a browser the skills still work from the recordings, and say which findings were not tested
live.

## What is inside

```
skills/                 the skills, in the Agent Skills format
  navigation-audit/
  product-page-audit/
  purchase-path-audit/
  checkout-audit/
  full-audit/           each with assets/report-template.html (the Quomerce report) and
                        scripts/build-report.mjs (fills it, embeds the pictures)
  data-query/           quick questions answered with a figure, no report
agents/                 two helpers for apps that run subagents: session-watcher, shop-tester
shared/                 what several skills need, copied into each skill that uses it

.claude-plugin/         Claude Code, Claude apps, Grok Build, Devin, ChatGPT's import, npx skills
.mcp.json               the Quomerce MCP server, for those
plugin.json, mcp.json   Agent Plugins: Codex and ChatGPT, Cursor, GitHub Copilot
.agents/plugins/        the Codex marketplace
.antigravity-plugin/    Antigravity, with mcp_config.json
gemini-extension.json   Gemini CLI
```

The helpers in `agents/` load in Claude Code, Cowork, Grok Build, Devin and Antigravity. Elsewhere the
skills do the same work themselves.

No hooks, no API keys to paste, and nothing runs on its own: the one script, the report builder,
runs only when the assistant builds a report, and reads only the template and the report's own
folder. The plugin sends nothing by itself: when the assistant calls a Quomerce tool, it
reads your shop's data through the Quomerce API under your sign-in.

## Privacy

Quomerce never records what visitors type into forms, and the skills never write a shopper's personal
data. See the [Privacy Policy](https://www.quomerce.com/privacy) and
[Terms](https://www.quomerce.com/terms).

## Working on this repository

- Edit `shared/`, never the copies in the skills: `shared/*.md` is copied into `references/`, the
  report template into `assets/`, the report builder into `scripts/`, of every skill
  (`data-query` gets only `quomerce-basics.md`, `product-page.md` goes only into the two skills that
  use it; see `ONLY` in `scripts/sync-shared.mjs`). Then run
  `node scripts/sync-shared.mjs`.
- `node scripts/check.mjs` checks the skills against the Agent Skills format, the references, assets
  and scripts they name, the copies, the report template's markers, and that every manifest carries
  the same version. CI runs it on every pull request.
- The report template (`shared/report-template.html`) carries the Quomerce
  dashboard's tokens from quomerce-app's `apps/web/src/index.css`. Change them there first.
- A release raises the version in every manifest at once.

Questions or problems: open an issue in this repository.

## License

MIT, see [LICENSE](LICENSE).
