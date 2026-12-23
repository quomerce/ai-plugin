---
name: full-audit
description: Run every Quomerce audit on one online shop at once - navigation (search, menu, lists, landing pages), product pages (why shoppers do not add to the cart) and the purchase path (cart, checkout form, delivery, signing in, payment) - and deliver one Quomerce-branded report (one HTML file) that follows shoppers from the first page to the order, each problem reported once, the top changes in order with the evidence for each and one plan sorted by complexity. Use when someone asks for a full, complete or whole-shop audit, a UX or CRO audit of the entire shop, everything that stops shoppers from buying, or one report covering navigation, product pages and checkout to hand to a shop's owner or team.
license: MIT
compatibility: Needs the Quomerce MCP server (https://api.quomerce.com/mcp) and an app that can write a file or show an HTML page. A browser tool (Playwright MCP or the app's own browser) walks the live shop and takes its screenshots; Quomerce SQL, Node.js and subagents (session-watcher, shop-tester) help a lot, as this audit is long.
metadata:
  author: Quomerce
  version: "2.2.0"
---

# Full audit

The answer is **one report** that follows shoppers through the whole shop, from the first page to
the order, in three parts:

1. **Finding the product** (the `navigation-audit`): the doors, search, the menu, category lists,
   filters, paid landings, broken pages.
2. **The product page** (the `product-page-audit`): from opening a product to adding it to the cart.
3. **From the cart to the order** (the `purchase-path-audit`, from the cart on): the cart, the form,
   delivery, signing in, payment, the thank-you page.

Adding to the cart belongs to the product page part here, so the purchase path part starts at the
cart; its map of every step from a product view to the order becomes this report's overview.

Each part is done the way its own audit does it, with the same checklists, and the same rules hold:
every fact is **counted** in the shop's Quomerce data (with its base and period), **seen** in
recordings (with a link to the moment) or **tried** on the live shop (with a screenshot); only real
friction that made buying harder or stopped it; taste is not a finding; nothing about page speed. The
worth of a full audit is that the shop owner reads **one ranked list**: the eight to ten problems
that cost the most shoppers across the whole shop, not three reports stapled together.

Read `references/quomerce-basics.md` before the first Quomerce call and `references/live-testing.md`
before you open the shop. For each part, its checklist: `references/navigation-areas.md` (with
`references/navigation-sql.md`), `references/product-page.md`, `references/purchase-path-stages.md` (with
`references/purchase-path-sql.md`). `references/report-design.md` before you write the report.

## 1. The shop, the period, the reader

Once, for all three parts:

- The shop: the host or id you were given, else `find_websites`; then `get_website` (time zone,
  currency, the account id for links).
- The period: the last 28 whole days, ending yesterday. If tracking started later, from its first
  day. Recordings: the last 14 days for browsing and product pages; visits that reached the cart are
  kept 30.
- `tracking_calendar` for the period: a sale, a holiday or a payday. Say so under **Limits**.
- The reader: write in the language the person writes in, unless they say the report is for someone
  who reads another (a Polish shop's owner: Polish). "Prepared by" is the name the person gives, else
  Quomerce.

## 2. Map the whole shop

The calls the three audits share, made once:

| Call | Used for |
|---|---|
| `tracking_overview`, once per device (`mobile`, `desktop`) | sessions, conversion and revenue per device |
| `tracking_funnel` with `breakdown: "device"` | the whole way, product view to order, phones against computers; which steps the shop reports; `stuck_at_payment` |
| `tracking_highlights` (no filter) | `by_stage` and `by_reason`: where shoppers who wanted to buy stopped, across the whole shop |
| `tracking_leaks` | every leak, each going to its part: `paid_landing`, `broken_page` to navigation; `payment_method`, `checkout_error`, `tracking_gap` to the purchase path |
| `tracking_issue_groups` with `status: "priority"`, `section: "sales"` | errors that cost orders, each going to the part whose page it breaks |
| `tracking_behaviours` (no `key`) | `seen_in_recordings`, and `list_ping_pong` and `dead_end`, each going to its part |

Then each part's own map, from its checklist, without repeating the calls above:

- **Finding the product:** `tracking_entry_pages` (without and with `device: "mobile"`),
  `tracking_next_steps` with `point` = `home`, `category`, `search`, `tracking_traffic_sources`, and
  the search and paging queries in `references/navigation-sql.md`.
- **The product page:** `tracking_entry_pages` with `entry_page_type: "product"`,
  `tracking_next_steps` with `point: "product"`, `tracking_highlights` with `stage: "product"`, and
  the queries in `references/product-page.md` (viewed and not added, pressed and nothing added, sold
  out).
- **From the cart to the order:** `tracking_funnel` with `breakdown: "payment_method"`,
  `tracking_next_steps` with `point` = `cart`, `checkout`, `payment`, `account`, `tracking_forms`,
  and the queries in `references/purchase-path-sql.md`.

Read the funnel for what the shop reports before reading any rate (a step with no sessions or fewer
than the next is not reported; no orders; no payment redirects: see the purchase path checklist), and say
it once under **Limits**.

Write down in a few lines: the share of phones; for every step from a product view to the order, how
many shoppers reach it and how many the next, per device; **the part that loses the most shoppers**;
and for each part **two to five places to dig into**, the most shoppers first. Give the parts room by
what they lose: a shop whose checkout loses most of its buyers gets more checkout places than menu
places. Skip a place the data shows works.

## 3. One problem, one finding

The parts overlap at their edges. Before going further, give every place one owner, so the report
never says the same thing twice:

- **A problem belongs to the part where shoppers meet it.** The product page's layout on phones and
  the buy button are the product page's, not navigation's. Adding to the cart is the product page's;
  everything after it is the purchase path's.
- **One cause seen in two parts is one finding.** Delivery costs missing on the product page and
  appearing only late in checkout is one finding, placed where most shoppers are lost, with its
  changes in both places. The same for an overlay that covers buttons on every page, or an error
  that breaks several pages.
- **The same recording** can back only one finding. If a shopper met two problems, use the moment
  of the one that stopped them.
- Before writing, put every finding's title side by side: two that a shop owner would read as the
  same thing become one.

## 4. Read the shop as a shopper

One walk through the live shop, on a phone (390 × 844), then once on a computer (1440 × 900), in the
order a shopper goes, with each part's checklist in hand (`references/live-testing.md`): arrive on
the busiest door and close the cookie banner as a shopper would; read the menu and search; open the
busiest list; open the busiest product and the one viewed most and added least; add the best seller
to the cart; go to checkout **as a guest** with plainly fake data; open every delivery method and
every payment method up to the provider's page; **stop there**. Never press the button that places
the order, never pay, never create an account.

Take a phone screenshot of each thing that becomes a finding, as a file (see **Pictures** in
`references/report-design.md`). Several tests and an app with subagents: hand them to `shop-tester`,
one part or method each.

## 5. Heatmaps and recordings

- **Heatmaps** (`tracking_heatmap` with `image: true`, `device: "mobile"`): at most six for the whole
  audit, chosen for the places on your list: usually the home page, the busiest list, search results,
  the busiest product page, the product viewed most and added least, the top paid landing. Read them
  as each checklist says: clicks, reach, overlays.
- **Recordings:** for every place, two or three that show the problem, found as its checklist says
  (`tracking_sessions`, `tracking_highlights` with a `stage` or `reason`, the recordings of a leak or
  an issue, `tracking_next_step_detail`). Read each with `tracking_session_story`, then
  `tracking_session_screenshots` at the moment. One line each: what the shopper tried, what they saw,
  what they did next, and the link with `?at=`. Say how many show it ("2 of 3"). On checkout pages,
  what was typed shows as `*`, and in older recordings a field can look empty until the shopper leaves
  it: take whether it was filled from `tracking_forms`.
- A full audit watches twenty to thirty recordings. Where your app has `session-watcher`, hand it the
  recordings of each part (one call per part, with the place and the moments to look at) and keep
  only its lines and links. Without it, watch the two clearest per place and say so under **Limits**.

A place no recording confirms is **to check**, or it goes.

## 6. Count, decide and prioritise

- Every finding keeps only facts that are counted, seen or tried, and one level: **counted** (the
  main claim is a number from the data), **seen** (shown in recordings, two of three), **to check**
  (one recording, or a lead you could not try).
- Count only now, with one number and its base. Money only where a tool priced it, with "about";
  never add up the money of different findings. Under about 200 sessions or 10 orders, "too few to
  tell".
- Missing data is not a shopper's problem: it goes under **Limits**, or becomes one finding for
  **Tracking setup** when the gap hides the answer.
- Each change is for this shop: name its menu items, products, buttons, fields, methods and pages,
  and quote its messages. Check live that it is not there already. No dark patterns.
- Who fixes it: developer, shop content, marketing, payments, tracking setup. How complex: **easy**
  (settings and content), **medium** (the theme or templates), **complex** (structure, product data,
  the checkout flow, payment or delivery integrations). No deadlines, dates or durations anywhere.
- **Rank across the whole shop** by shoppers lost × how hard it stops them × complexity, easier first
  when close. A problem in checkout that stops shoppers who had decided usually weighs more than a
  menu label, but count, do not assume. Keep the **eight to ten** strongest findings in all, at least
  one per part unless a part shows nothing worth fixing (say so in its intro). The top five go in the
  summary, from any part.

## 7. Write the report

Follow `references/report-design.md` (the full audit labels). Its parts, in order:

1. **Cover:** the shop, the title, the answer in one or two sentences (where the shop loses the most
   shoppers, and the change that matters most), the period, sessions, orders, who prepared it.
2. **Summary:** two sentences, three or four headline figures (from product view to order on phones
   against computers, the step that loses the most, one figure per part when they fit), the top five
   changes, each linked to its finding.
3. **Contents.** 4. **Where the data comes from.**
5. **How shoppers go from the first page to the order:** devices; the doors in one row of bars; every
   step from a product view to the order as bars, phones beside computers; one sentence per part on
   what it loses.
6. **The three parts**, in shop order: finding the product, the product page, from the cart to the
   order. Each part opens with a section without a number: its name, one sentence and its headline
   figure. Then its findings, numbered on across the parts (1 to 10, not 1 to 3 per part), in each
   part the most shoppers first. Each finding: the problem in shop words as its title, one or two
   sentences with the number, the level, owner and complexity; **What we see**; **Where to see it**
   (recordings, pages, heatmaps); a screenshot, a link card or bars; **What to change**, numbered.
7. **Plan:** every change of every part under easy, medium or complex, as boxes to tick, each
   followed by its finding's number. No dates.
8. **Limits:** period, consent, steps or orders the shop does not report, sale season, correlation,
   what was not tried live (and that no order was placed), how many recordings were watched.
9. **Sources:** every recording, report and page the findings rest on, grouped by part.

As long as the evidence, no longer: three to five facts and three to five changes per finding. No tool
names, ids or SQL in the text.

Save it as `<host>-full-audit-<YYYY-MM-DD>.html` in the working folder, or where the person asks, and
build it with `scripts/build-report.mjs` where you can run Node (it embeds the pictures and flags
placeholders left). Where your app can publish or show an HTML page (an artifact, a canvas), do that
too. In the chat, give the five top changes in five lines and where the report is, not the report
again.

## Narrower requests

- **One part** ("just the checkout", "only navigation"): that part's own skill, `navigation-audit`,
  `product-page-audit` or `purchase-path-audit`, gives the deeper report.
- **Two parts:** this skill with those parts only; the map and the plan cover just them.
- **Not enough time or tokens for all of it:** say so before starting, and offer the part that loses
  the most shoppers (from step 2) as its own audit first.
- **Before and after:** once changes are live, run the audit again on a period of the same length
  that starts on the change day, with `tracking_calendar` for both, and compare the same steps, each
  with its base.
- **No browser:** work from heatmaps, forms and recordings, mark what you could not try as **to
  check**, and say in **Limits** that the live shop was not opened.
- **No file:** an app that can neither write a file nor show a page gets the same report as
  Markdown, and one line saying the branded file needs an app that can save files.
