---
name: data-query
description: Answer a quick question about an online shop from its Quomerce data - a count, a total, a split or a comparison - with the tracking tools first and Quomerce SQL (sql_schema, sql_explain, sql_query) only for what no tool returns. Use when someone asks a short data question outside an audit, such as how many orders came from phones last week, which hours people buy at, how long buyers take to decide, which traffic source brings buyers, or how much was left in unfinished checkouts, or when another skill needs a figure no tool gives.
license: MIT
compatibility: Needs the Quomerce MCP server (https://api.quomerce.com/mcp). Quomerce SQL is on for most accounts; without it the skill answers from the tracking tools.
metadata:
  author: Quomerce
  version: "2.1.0"
---

# Quick data question

Read `references/quomerce-basics.md` first: the shop, its time zone and currency, and how to read the
numbers. This skill answers one short question with a figure. A question about **why** shoppers do
something ("why do they leave the cart?") needs recordings: offer the matching audit instead.

## Tools or SQL?

Use a tracking tool when one answers the question: it applies the dashboard's rules, and the person
can open the same page. `tracking_overview` (with `compare`), `tracking_funnel`,
`tracking_traffic_sources`, `tracking_entry_pages`, `tracking_pages`, `tracking_forms`,
`tracking_next_steps` and `tracking_sessions` cover most questions. Use SQL only for what none of them
returns. If the `sql_*` tools are missing, the account does not have SQL: say so in one line and
answer as far as the tools go.

## Writing the query

1. `sql_schema` **once per conversation, before the first query.** It lists the tables (`sessions`,
   `events`, `errors`, `orders`, `screen_text`), their columns, notes on how to read them, and
   `recipes`: example queries. Start from the closest recipe instead of writing from scratch.
2. For a query over more than 7 days of `events` or `screen_text`, run `sql_explain` first. If it
   reads hundreds of millions of rows, narrow the range.
3. `sql_query` with the shop's `website_id`. The call fixes the website: write no `site_id` filter.
   Send queries one after another, not several at once.
4. An error says what is wrong (an unknown column names the close ones; a refused query says what
   to write instead). Fix the query and try again. A timeout means: a shorter range.

## Rules that keep the numbers right

These do not fail with an error; they give a wrong number.

- **Money is in major units in SQL** (`orders.value` `129.99`), unlike the tracking tools (minor
  units, `12999`). Do not divide by 100. Add up revenue only for `has_value = 1` and
  `currency IN ({currency:String}, '')`.
- **Local days**: `toDate(ts, {tz:String})`, `toHour(ts, {tz:String})`, never plain `toDate(ts)`.
  `sessions.session_date` is the UTC day, fine for filtering a range, not for a per-day split.
- **Time first.** Every query filters on time: `session_date` or `started_at` for `sessions`, `ts`
  for `events`, `errors` and `screen_text`, `placed_at` for `orders`. 28 days is a good default; at
  most 92. End the range yesterday unless the person asked about today.
- **Orders come from `orders`**, never from `events` with `type = 'purchase'`. An order does not raise
  `sessions.max_funnel_step`: for "reached the order", join `orders`.
- **Consent and bots are already applied.** Do not try to add the other visits back.
- Aggregate and return a few rows, never raw events or lists of visitors.
- ClickHouse syntax: `JOIN … USING (col)` with parentheses, `IN (SELECT …)` rather than `IN table`,
  literal values instead of `WITH 10 AS name`, `toDateTime(ts)` inside `windowFunnel` and
  `sequenceMatch`, and an output named differently from a column it is compared with (`fp`, not
  `fingerprint`).

## What to write

The answer in words first, then a small table if it helps. Say the period, that days are the shop's
local days, and what was counted ("visits with cookie consent", "orders the browser reported"), with
the base of every rate ("41 of 380 visits"). Under about 200 visits or 10 orders, say it is too few to
tell. Do not show the SQL unless asked. If a recording would show what the number means, offer to
watch two or three.
