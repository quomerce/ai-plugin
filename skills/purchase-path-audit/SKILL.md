---
name: purchase-path-audit
description: Audit the way from product to order on an online shop (adding to the cart, the cart, checkout with its form, delivery and signing in, payment and the thank-you page) to find the steps where shoppers who meant to buy are lost and why, from the Quomerce funnel, forms, paths and recordings and the live shop on a phone, and deliver it as a Quomerce-branded report (one HTML file) with the top changes in order, the evidence for each and a plan sorted by complexity. Use when someone asks for a checkout, cart, conversion or CRO audit, why shoppers abandon the cart or checkout, why people do not finish buying, why payments fail, which form field, delivery or payment method causes trouble, where the funnel leaks, or wants an audit of the buying process to hand to a shop's owner or team.
license: MIT
compatibility: Needs the Quomerce MCP server (https://api.quomerce.com/mcp) and an app that can write a file or show an HTML page. A browser tool (Playwright MCP or the app's own browser) walks the live shop and takes its screenshots; Quomerce SQL and Node.js help.
metadata:
  author: Quomerce
  version: "2.2.0"
---

# Purchase path audit

The answer is a **report**, not a chat reply: four to seven places between a product page and the
order where shoppers who meant to buy are lost, each proven, each with changes concrete enough to
hand to a developer, the person who runs the shop or the payment provider, in the Quomerce template.
Its worth is that every line is true for this shop. Each fact is one of three kinds, and the report
says which:

- **counted** in the shop's Quomerce data, with its base and period;
- **seen** in recordings of real shoppers, with a link to the moment;
- **tried** on the live shop, with a screenshot.

Only real friction belongs in it: something that made buying harder or stopped the order. A shopper
leaving the cart is not a finding by itself; many compare, save for later or wait for payday. A
finding is what they met: a cost they had not seen, a field that refused them, an account they had
to create, a payment that failed, an error. "Checkout converts 62 %" is out; "on phones 41 of 380
shoppers in checkout go back to the cart right after delivery costs appear, and the cart never shows
them" is in. Say nothing about page speed or loading times: from recordings, slow and still deciding
look the same.

Read `references/quomerce-basics.md` before the first Quomerce call, `references/live-testing.md`
before you open the shop, `references/purchase-path-sql.md` before writing SQL,
`references/purchase-path-stages.md` for what to check at each step from the cart on, `references/product-page.md` for adding to the cart, and
`references/report-design.md` before you write the report.

## 1. The shop, the period, the reader

- The shop: the host or id you were given, else `find_websites`; then `get_website` (time zone,
  currency, the account id for links).
- The period: the last 28 whole days, ending yesterday. If tracking started later, from its first
  day. Recordings: the last 14 days; visits that reached the cart are kept 30.
- `tracking_calendar` for the period: a sale, a holiday or a payday changes how people buy. Say so
  under **Limits**.
- The reader: write in the language the person writes in, unless they say the report is for someone
  who reads another (a Polish shop's owner: Polish). "Prepared by" is the name the person gives, else
  Quomerce.

## 2. Map the path

Call these together; they do not depend on each other:

| Call | Gives |
|---|---|
| `tracking_funnel` with `breakdown: "device"` | each step's conversion and loss, phones against computers, and `stuck_at_payment` |
| `tracking_funnel` with `breakdown: "payment_method"` | how often each payment method ends in an order |
| `tracking_funnel` with `breakdown: "browser"` | a step that fails on one browser (an in-app browser, an old Safari) |
| `tracking_next_steps` with `point` = `cart`, `checkout`, `payment`, `account` | where shoppers go after each step: on, back to a product, to a delivery or returns page, to sign in, or nothing |
| `tracking_highlights` (no filter) | `by_stage` and `by_reason`: who wanted to buy and stopped, where, and why |
| `tracking_forms` | the checkout form field by field (drop, error and refill rates, the messages shown), the cart's code field, the sign-in form |
| `tracking_leaks` | `payment_method`, `checkout_error` and `tracking_gap` leaks, with recordings |
| `tracking_issue_groups` with `status: "priority"`, `section: "sales"` | errors on cart and checkout pages that cost orders |
| `tracking_behaviours` (no `key`) | `seen_in_recordings`: problems already seen in recordings on the cart and checkout |
| SQL, `references/purchase-path-sql.md` | baskets near the free-delivery threshold, products taken out, messages in the cart, delivery choice |

Read the funnel first for what the shop reports, before reading any rate:

- **A step the shop does not send:** a step with no sessions, or fewer than the step after it (more
  shoppers "submitting payment" than "starting checkout"), is not reported reliably. Do not read a
  drop into it: compare the steps around it, and say which under **Limits**.
- **No orders reported** (`{"available": false}`): no step can be compared with buying. Work from the
  steps and the recordings, and say so on the cover.
- **No payment redirects** (`stuck_at_payment.available: false`): the shop does not report sending
  shoppers to pay; payment is read from the methods chosen and the recordings.

Then write down in a few lines: the share of phones; how many shoppers reach each step and how many
the next, in shoppers, not only in rates, per device; the step that loses the most shoppers who had
a product in the cart; and **the four to seven places to dig into**, the most shoppers first. The
usual places are adding to the cart, the cart, the checkout form, delivery, signing in, payment, and
errors on the way (`references/purchase-path-stages.md`). Skip a place the data shows works.

## 3. Walk the path as a shopper

On the live shop, on a phone (390 × 844), then once on a computer (1440 × 900)
(`references/live-testing.md`): close the cookie banner as a shopper would, open the best seller (or
the busiest product), choose a variant, add it to the cart, open the cart, go to checkout **as a
guest**, fill the form with plainly fake data, choose delivery, choose payment, and **stop there**.
Never press the button that places the order, never pay, never create an account. Go through every
option, not only the first. Note what is there before judging it:

- **When the full price is known:** the first screen where the delivery cost and the total appear.
- **The cart:** the button to go on (first screen or not), the code field, the free-delivery line,
  what changing the quantity and removing a product do.
- **Account:** whether buying as a guest is offered, where, and whether it is the first option.
- **The form, field by field:** how many fields, which are required, the keyboard each opens,
  autofill, how the phone number and postcode must be written; send it once empty and once with one
  mistake in each field that stands out in the data: where the message appears, what it says,
  whether what was typed stays.
- **Delivery, every method:** its cost before choosing, the pickup-point map on a phone (open,
  search by postcode, close), whether a method disappears or its cost changes after the address.
- **Payment, every method shoppers use:** the methods and their order; for each, the provider's page
  up to the first field only, the amount on it, then the browser's back button: is the cart still
  there, can another method be chosen?
- **Terms and consents:** what must be ticked, where, and what an unticked box shows.
- **Anything that covers** a button (a chat bubble, the cookie banner, a pop-up).

Take a phone screenshot of each thing that becomes a finding, as a file (see **Pictures** in
`references/report-design.md`). Nothing personal in them.

## 4. Watch the shoppers at each place

For every place, two or three recordings that show the problem:

- `tracking_sessions` narrows to them: `reached_step` with `not_step` (`reached_step: 2, not_step: 3`
  = added to the cart, never started checkout; `reached_step: 3, not_step: 6` = started checkout, no
  order; `reached_step: 4, not_step: 6` = chose how to pay, no order), `device`, `browser`,
  `payment_method`, `url`, `has_frustration`, `has_errors`.
- `tracking_highlights` with `stage` (`cart`, `checkout`, `payment`) or a `reason` (`left_cart`,
  `cart_removed`, `form_pause`, `form_errors`, `left_checkout`, `left_payment`, `paid_again`,
  `came_back`, `stuck`); a `group` lists all of one kind.
- The example sessions of `stuck_at_payment`, the recordings of a leak, `tracking_next_step_detail`
  for one row after a step.

Read each with `tracking_session_story`, then `tracking_session_screenshots` at the moment. Checkout
pages are masked: what was typed shows as `*`, and in older recordings a field can look empty until
the shopper leaves it (`references/purchase-path-stages.md`, the form). So watch what the page
answered (a message, a field marked red, a button that did nothing, the page the shopper came back
to), and take whether a field was filled from `tracking_forms`, not from the picture. One line each: what the
shopper tried, what they saw, what they did next, and the link with `?at=`. Say how many of the
watched recordings show it ("2 of 3"). A place no recording confirms is **to check**, or it goes.
More than about six recordings in all: hand them to `session-watcher` where your app has it; more
than two live tests: to `shop-tester`.

## 5. Count, decide and prioritise

- Every place keeps only facts that are counted, seen or tried. Give each one level: **counted**
  (the main claim is a number from the data), **seen** (shown in recordings, two of three), **to
  check** (one recording, or a lead you could not try).
- Count only now, with one number and its base: "38 of 410 shoppers who reached checkout on a phone,
  10–23 Nov". Money only where a tool priced it (a leak, an issue's revenue impact), with "about";
  never add up the money of different findings. Under about 200 sessions or 10 orders, say "too few
  to tell".
- A method or field that does worse is a lead, not a cause: shoppers who pick a slow delivery or
  type a company name may just be different shoppers. It becomes a finding when recordings or the
  live test show what went wrong there.
- Missing data is not a shopper's problem: a step or orders the shop does not report go under
  **Limits**, or become one finding for **Tracking setup** when the gap hides the answer.
- Each change is for this shop: name its buttons, fields, methods and pages, and quote its messages.
  Check live that it is not there already. No dark patterns: no pre-ticked extras, no costs revealed
  at the end, no fake countdowns, no "No, I don't want to save" buttons. A consent the law requires
  stays; make it clear instead.
- Who fixes it: developer, shop content, payments (the provider or its settings), tracking setup,
  marketing. How complex: **easy** (settings and content: texts, the order of methods, a field made
  optional in the admin), **medium** (the theme or templates: the cart on phones, messages, the
  form's layout), or **complex** (the checkout flow, payment or delivery integrations).
- Complexity is all the report says about a change's size. Give no deadlines, dates, durations or
  guesses of how long a change takes, here or anywhere in the report.
- Rank by shoppers lost × how hard it stops them × complexity, easier first when close. The top five
  go in the summary.

## 6. Write the report

Follow `references/report-design.md` (the purchase path labels). Its parts, in order:

1. **Cover:** the shop, the title, the answer in one or two sentences, the period, sessions, orders,
   who prepared it.
2. **Summary:** two sentences, three or four headline figures (from product to order on phones
   against computers, the step that loses the most, shoppers stuck at payment when there are any),
   the top five changes.
3. **Contents.** 4. **Where the data comes from.** 5. **How shoppers go from product to order:**
   devices; each step as bars (the share of product viewers that reaches it), phones beside
   computers; where they go after the cart and checkout; the payment methods.
6. **The places**, the most shoppers lost first. Each: the problem in shop words as its title, one or
   two sentences with the number, the level, owner and complexity; **What we see**; **Where to see
   it** (recordings, pages); a screenshot, a link card or bars; **What to change**, numbered.
7. **Plan:** every change under easy, medium or complex, as boxes to tick. No dates.
8. **Limits:** period, consent, steps or orders the shop does not report, sale season, correlation,
   what was not tried live (and that no order was placed).
9. **Sources:** every recording, report and page the findings rest on.

As long as the evidence, no longer: three to six facts and three to six changes per place. No tool
names, ids, field keys or SQL in the text.

Save it as `<host>-purchase-path-audit-<YYYY-MM-DD>.html` in the working folder, or where the person
asks, and build it with `scripts/build-report.mjs` where you can run Node (it embeds the pictures and
flags placeholders left). Where your app can publish or show an HTML page (an artifact, a canvas), do
that too. In the chat, give the five top changes in five lines and where the report is, not the
report again.

## Narrower requests

- **One step** ("audit our checkout", "why do people leave the cart?"): step 1, step 2 for that step,
  steps 3 to 5 for its places, and the same report with that step's places, without the plan columns.
- **Payments** ("why do payments fail?"): `stuck_at_payment` and `breakdown: "payment_method"` in
  `tracking_funnel`, the `payment_method` leak, `left_payment` and `paid_again` in the highlights; try
  each method up to the provider's page only; ask the person for the provider's refusal reasons if
  they have them.
- **The form** ("which field loses people?"): `tracking_forms` for the checkout form, `form_pause`
  and `form_errors` with the field as `place`, and the live test of that field.
- **Why sales dropped:** first `tracking_overview` with `compare: true`, `tracking_calendar` and
  `get_uptime` for the same days. Fewer visitors is a traffic question, not this audit's: say which
  source fell (`tracking_traffic_sources` with `compare: true`). The same visitors buying less: find
  the step that fell, then steps 2 to 5 for that step and the days around the drop.
- **The product page in depth:** the `product-page-audit` skill. **Finding products** (menu, search,
  lists): `navigation-audit`. **The whole shop in one report:** `full-audit`.
- **Before and after:** once changes are live, run the audit again on a period of the same length
  that starts on the change day, with `tracking_calendar` for both, and compare the same steps, each
  with its base. At least 200 sessions and 10 orders in each period before a verdict.
- **The shop's code is open** (a coding agent in the shop's repository): with each finding, point to
  the file or template from the error's stack or the element, and propose the change.
- **No browser:** work from the recordings, mark what you could not try as **to check**, and say in
  **Limits** that the live shop was not opened.
- **No file:** an app that can neither write a file nor show a page gets the same report as
  Markdown, and one line saying the branded file needs an app that can save files.
