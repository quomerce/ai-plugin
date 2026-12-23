<!-- Copied from shared/purchase-path-sql.md by scripts/sync-shared.mjs. Edit that file, not this one. -->

# Queries for the purchase path

For `sql_query`, one website at a time. `{tz:String}` and `{currency:String}` are filled in with the
shop's own. Every table holds consented, non-bot visits only, as the dashboard counts them. Values in
`orders.value` and `events.amount` are in **major units** (`129.99`), unlike the tracking tools.
Filter on time first, and write `IN (SELECT …)`, not `IN table`. Replace the `<…>` parts with literal
values: the checker does not accept `WITH 10 AS name`. One website runs at most two queries at a
time: send them one after another. Without SQL, take the same figures from the tools named under
each query. The product page's queries are in the product page checklist; `sql_schema` has more
recipes (`abandoned_checkouts_value`, `payment_retries`, `funnel_in_order`).

## Basket size

The average order and how orders spread:

```sql
SELECT count() AS orders, round(avg(value)) AS average_order,
  arrayMap(x -> round(x), quantiles(0.1, 0.25, 0.5, 0.75, 0.9)(toFloat64(value))) AS p10_p25_p50_p75_p90,
  round(countIf(length(JSONExtractArrayRaw(items)) >= 2) / count() * 100, 1) AS orders_with_2_products_pct
FROM orders
WHERE placed_at >= now() - INTERVAL 28 DAY AND has_value = 1 AND currency IN ({currency:String}, '')
```

Orders just under a threshold the shop has (free delivery, a gift, a discount tier). `<T>` is the
threshold, `<T80>` is 80 % of it:

```sql
SELECT count() AS orders,
  countIf(value >= <T80> AND value < <T>) AS just_under,
  round(avgIf(<T> - value, value >= <T80> AND value < <T>)) AS average_gap,
  countIf(value >= <T>) AS at_or_over
FROM orders
WHERE placed_at >= now() - INTERVAL 28 DAY AND has_value = 1 AND currency IN ({currency:String}, '')
```

Many orders just under it: the cart should say how far away free delivery is. Without SQL: the
average order from `tracking_overview`.

## Taken out of the cart

Products shoppers removed, and whether those visits still ordered:

```sql
SELECT product_id AS product, any(toString(props.product.name)) AS name,
  uniqExact(session_id) AS removed_in,
  uniqExactIf(session_id, session_id IN (SELECT session_id FROM orders
    WHERE placed_at >= now() - INTERVAL 29 DAY)) AS still_ordered
FROM events
WHERE ts >= now() - INTERVAL 28 DAY AND type = 'cart_removed'
GROUP BY product
ORDER BY removed_in DESC
LIMIT 15
```

A product removed often by visits that then ordered something else is a choice, not a problem. One
removed and followed by leaving is a lead: watch two (`tracking_highlights` with
`reason: "cart_removed"`; `place` is the product). Needs the shop to report removals; without them,
`cart_removed` in the highlights still comes from the recordings.

## Messages in the cart

Text cart pages held, read from recordings: a code that is not valid, a minimum order, a quantity no
longer available, the free-delivery line. Put the shop's own words in the list, in its language
(for a Polish shop `'nieprawidłow', 'minimaln', 'niedostępn', 'brakuje', 'darmow'`; for an English one
`'invalid', 'minimum', 'not available', 'away from', 'free delivery'`):

```sql
SELECT substring(t.text, 1, 100) AS text_seen, max(t.after_load) AS appeared_later,
  uniqExact(t.session_id) AS sessions,
  uniqExactIf(t.session_id, t.session_id IN (SELECT session_id FROM orders
    WHERE placed_at >= now() - INTERVAL 29 DAY)) AS still_ordered
FROM screen_text AS t
WHERE t.ts >= now() - INTERVAL 28 DAY
  AND t.page_load_id IN (SELECT page_load_id FROM events
    WHERE ts >= now() - INTERVAL 28 DAY AND type = 'page_view' AND page_type = 'cart')
  AND multiSearchAnyCaseInsensitive(t.text, ['<word>', '<word>'])
GROUP BY text_seen
ORDER BY sessions DESC
LIMIT 20
```

`appeared_later = 1` is a message that came after the page loaded, usually after the shopper did
something. Text in the page is not always on the screen: check where it sits on a phone. Checkout,
thank-you and account pages are masked and hold no text, so this works for the cart only.
`screen_text` holds only recorded visits: the counts are a floor.

## Delivery choice

Delivery methods chosen, by device, and how many of those visits ordered. Needs the shop to report
the delivery choice; without it, the delivery field in `tracking_forms`.

```sql
SELECT e.method AS delivery, s.device_type AS device, uniqExact(e.session_id) AS chose_in,
  uniqExactIf(e.session_id, e.session_id IN (SELECT session_id FROM orders
    WHERE placed_at >= now() - INTERVAL 29 DAY)) AS ordered_in,
  round(ordered_in / chose_in * 100, 1) AS order_pct
FROM events AS e
JOIN (SELECT session_id, device_type FROM sessions WHERE session_date >= today() - 29) AS s USING (session_id)
WHERE e.ts >= now() - INTERVAL 28 DAY AND e.type = 'shipping_method_selected'
GROUP BY delivery, device
HAVING chose_in >= 10
ORDER BY chose_in DESC
LIMIT 20
```

A method far below the others is a lead, not a cause: shoppers who pick a slow or costly method may
just be undecided. Try that method live up to its last field, and watch two sessions that chose it
and left (`tracking_sessions` with `reached_step: 3` and `not_step: 6`, then look for the method in
their stories).
