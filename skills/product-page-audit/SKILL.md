---
name: product-page-audit
description: Audit an online shop's product pages, to find why shoppers open a product and do not add it to the cart, from Quomerce funnel, paths, heatmaps and recordings and the live shop on a phone (the first screen, choosing a variant, the buy button, price, delivery and returns, photos, reviews, sold-out products, products viewed a lot but rarely added), and deliver it as a Quomerce-branded report (one HTML file) with the top changes in order, the evidence for each and a plan sorted by complexity. Use when someone asks for a product page audit or review, why shoppers do not add to cart, why a product does not sell, what to change on a product page, or how product pages work on phones.
license: MIT
compatibility: Needs the Quomerce MCP server (https://api.quomerce.com/mcp) and an app that can write a file or show an HTML page. A browser tool (Playwright MCP or the app's own browser) reads the live shop and takes its screenshots; Quomerce SQL and Node.js help.
metadata:
  author: Quomerce
  version: "2.0.2"
---

# Product page audit

The answer is a **report**, not a chat reply: four to seven things on the product pages that stop
shoppers adding to the cart, each proven, each with changes concrete enough to hand to a developer or
to whoever writes the product texts, in the Quomerce template. Its worth is that every line is true
for this shop. Each fact is one of three kinds, and the report says which:

- **counted** in the shop's Quomerce data, with its base and period;
- **seen** in recordings of real shoppers, with a link to the moment;
- **tried** on the live shop, with a screenshot.

Only what got in the way of buying belongs in it: a button that did nothing, an answer the page did
not give, a variant that could not be chosen, a product that turned out to be sold out. Taste is not a
finding. "The photos look amateur" is out; "on phones the buy button sits under five photos and a
banner, 58 % of views never reach it, and 3 of 4 recordings scroll down, back up and leave" is in.
Say nothing about page speed or loading times: from recordings, slow and still reading look the same.

Read `references/quomerce-basics.md` before the first Quomerce call, `references/live-testing.md`
before you open the shop, `references/product-page.md` for what to count, watch and try in each part
of the page and for its SQL, and `references/report-design.md` before you write the report.

## 1. The shop, the period, the reader

- The shop: the host or id you were given, else `find_websites`; then `get_website` (time zone,
  currency, the account id for links).
- The period: the last 28 whole days, ending yesterday. If tracking started later, from its first
  day. Recordings: the last 14 days, so there is something to watch.
- `tracking_calendar` for the period: a sale or a holiday changes what sells. Say so under
  **Limits**.
- What the shop reports: `tracking_funnel` with `breakdown: "device"`. Step 1 (product viewed) and
  step 2 (added to cart) are this audit's measure. A shop with no step 2 does not report adds to the
  cart: take the share that goes on to the cart from `tracking_next_steps` with `point: "product"`
  instead, and say so under **Limits**.
- The reader: write in the language the person writes in, unless they say the report is for someone
  who reads another (a Polish shop's owner: Polish). "Prepared by" is the name the person gives, else
  Quomerce.
- One product, a list of products or one kind of product named: the audit is about those pages. Go on
  with them in every step.

## 2. Map how shoppers use product pages

Call these together, on phones (`device: "mobile"`) unless said otherwise:

| Call | Gives |
|---|---|
| `tracking_funnel` with `breakdown: "device"` | how many product viewers add to the cart, on phones and on computers |
| `tracking_entry_pages` with `entry_page_type: "product"` | product pages as doors: how many sessions land on one, leave after it, reach the cart; the busiest product paths |
| `tracking_next_steps` with `point: "product"`, phone and computer | after a product: another product, back to a list, the cart, a delivery or returns page, or nothing |
| `tracking_highlights` with `stage: "product"` | shoppers who clearly wanted a product and did not add it, with why: `long_look`, `compared`, `rage_clicks`, `dead_clicks`, `came_back`, `stuck` |
| `tracking_behaviours` (no `key`) | `seen_in_recordings` on product pages (problems an AI model reported: leads to check, not findings); `list_ping_pong` and `dead_end`, where they happen and whether they convert worse |
| `tracking_issue_groups` with `status: "priority"`, `section: "sales"` | errors on product pages that cost orders. Only these: an error shoppers do not notice is not this audit's |
| SQL, `references/product-page.md` | each busy product's add rate, presses of the buy button that added nothing, sold-out pages, what the pages say about delivery and returns |

From this, write down in a few lines: the share of phones, the add rate on phones and computers, the
products that matter (the five busiest, and those viewed most and added least against products of
their kind and price), where shoppers go after a product, and **the four to seven parts of the page
to dig into**, the most shoppers first (`references/product-page.md`: the first screen, variants and
the button, price, delivery and returns, photos and description, reviews, sold-out products, products
viewed and not added, comparing, after the press, overlays). Skip a part the data shows works.

## 3. Read the product pages as a shopper

Open the live shop on a phone (390 × 844), then once on a computer (1440 × 900). Close the cookie
banner as a shopper would; never order, sign up or pay (`references/live-testing.md`). Open three
pages: the busiest product, the best seller if it is another, and the product viewed most and added
least. Arrive the way most shoppers do (from a list, a search or an ad's address with its query
string). Note what is there before judging it:

- **The first screen:** what fills it (pictures, banners, the cookie banner, a pop-up), and how many
  swipes to the price and the buy button.
- **Variants:** how sizes, colours and quantity are chosen; press the button without choosing; choose
  one that is sold out.
- **Price, delivery, returns:** delivery cost or the free-delivery threshold, delivery time, returns,
  paying in parts, near the button or only behind a tab or a link.
- **Photos and description:** swipe and zoom the gallery, open every tab; is the size, what is in the
  box, the dimensions there; a size guide.
- **Reviews:** rating and count near the price.
- **After the press:** what shows that it worked, what it covers, where it leads.
- **A sold-out product:** what the page offers instead.

Take a phone screenshot of each thing that becomes a finding, as a file (see **Pictures** in
`references/report-design.md`).

## 4. Heatmaps of the product pages

`tracking_heatmap` with `image: true` and `device: "mobile"` for the busiest product page and the one
viewed most and added least; add the busiest on desktop when phones do much worse. At most five; each
takes 10–40 s.

Read four things. **Reach:** which of the name, price, variant choice, buy button, delivery line and
reviews sit above the 75 % line and which below 50 %. **Clicks:** the click rate of photos, variants,
tabs, reviews, the size guide, delivery and returns, and of the buy button itself. **Revenue per
click:** elements whose clickers order far more often than the page's visitors are what buyers need;
they belong higher and bigger. **Overlays:** what covers the button or the price, and its clicks. You
can see these pictures but not save them: the report links to the heatmap and says what it shows.

## 5. Watch the shoppers in each part

For every part, two or three recordings that show the problem:

- `tracking_sessions` narrows to them: `url` or `entry_path` of the page, `reached_step: 1` with
  `not_step: 2` (viewed a product, added nothing), `clicked_selector` with `clicked_path`, `device`,
  `has_frustration`.
- `tracking_highlights` with `stage: "product"` and a `reason`; `to_watch` from the query "Pressed the
  button, nothing added"; `tracking_next_step_detail` for one row after a product (the delivery page,
  `none`).

Read each with `tracking_session_story`, then `tracking_session_screenshots` at the moment (on a
product page where the shopper hesitated, the cursor's last two seconds are drawn in red: what were
they looking at?). One line each: what the shopper tried, what they saw, what they did next, and the
link with `?at=`. Say how many of the watched recordings show it ("2 of 3"). A part no recording
confirms is **to check**, or it goes. More than about six recordings in all: hand them to
`session-watcher` where your app has it.

## 6. Count, decide and prioritise

- Every part keeps only facts that are counted, seen or tried. Give each one level: **counted** (the
  main claim is a number from the data), **seen** (shown in recordings, two of three), **to check**
  (one recording, or a lead you could not try).
- A problem Quomerce reported is none of these until you saw it yourself. Judge again whether it is
  real and how much it got in the way, in your own words; never copy its text or severity
  (**Problems Quomerce reports are leads** in `references/quomerce-basics.md`).
- A product that sells less than others is not a finding by itself. Name what on its page differs
  from a similar product that sells, and show a shopper meeting it.
- Each change is for this shop: name its products, buttons, tabs and texts. Check live that it is not
  there already; if it is there but below the first screen on a phone, the change is to move it. No
  dark patterns: no invented scarcity ("only 2 left" that is not true), no fake countdowns, no
  pre-ticked extras.
- Who fixes it: developer, shop content (texts, photos, product data), marketing. How complex:
  **easy** (settings and content: a delivery line, a text, the order of photos), **medium** (the theme
  or template: the layout on phones, a sticky button, the variant picker), or **complex** (product data
  across the catalogue, or something the shop does not have yet, such as reviews or size tables).
- Complexity is all the report says about a change's size. Give no deadlines, dates, durations or
  guesses of how long a change takes, here or anywhere in the report.
- Rank by shoppers reached × how hard it stops them × complexity, easier first when close. The top
  five go in the summary.

## 7. Write the report

Follow `references/report-design.md` (the product page labels). Its parts, in order:

1. **Cover:** the shop, the title, the answer in one or two sentences, the period, sessions, orders,
   who prepared it.
2. **Summary:** two sentences, three or four headline figures (product views on phones, the add rate
   on phones against computers, the share that leaves after a product), the top five changes.
3. **Contents.** 4. **Where the data comes from.** 5. **How shoppers use product pages:** devices,
   the add rate, product pages as doors, where shoppers go after a product (as bars), the products in
   this audit.
6. **The parts**, most shoppers first. Each: the problem in shop words as its title, one or two
   sentences with the number, the level, owner and complexity; **What we see**; **Where to see it**
   (recordings, pages, heatmaps); a screenshot, a link card or bars; **What to change**, numbered.
7. **Plan:** every change under easy, medium or complex, as boxes to tick. No dates.
8. **Limits:** period, consent, steps the shop does not report, sale season, correlation, what was
   not tried live, problems Quomerce reported that you left out and why.
9. **Sources:** every recording, report and page the findings rest on.

As long as the evidence, no longer: three to six facts and three to six changes per part. No tool
names, ids or SQL in the text.

Save it as `<host>-product-page-audit-<YYYY-MM-DD>.html` in the working folder, or where the person
asks, and build it with `scripts/build-report.mjs` where you can run Node (it embeds the pictures and
flags placeholders left). Where your app can publish or show an HTML page (an artifact, a canvas), do
that too. In the chat, give the five top changes in five lines and where the report is, not the
report again.

## Narrower requests

- **One product** ("why does X not sell?"): steps 1 and 2 for its page, its heatmap on both devices,
  three recordings of shoppers who left it, the page live next to a similar product that sells, and
  the same report with the parts found, without the plan columns.
- **One part** ("are our delivery costs clear?", "does the size choice work?"): steps 1 and 2 for
  what concerns it, steps 3 to 6 for that part, the same report with one part.
- **After the cart** (cart, checkout, payment): the `purchase-path-audit` skill. **Finding the
  product** (menu, search, lists): `navigation-audit`.
- **Before and after:** once changes are live, run the audit again on a period of the same length
  that starts on the change day, with `tracking_calendar` for both, and compare the same figures,
  each with its base.
- **No browser:** work from heatmap pictures and recordings, mark what you could not try as **to
  check**, and say in **Limits** that the live shop was not opened.
- **No file:** an app that can neither write a file nor show a page gets the same report as
  Markdown, and one line saying the branded file needs an app that can save files.
