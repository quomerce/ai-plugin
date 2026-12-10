<!-- Copied from shared/product-page.md by scripts/sync-shared.mjs. Edit that file, not this one. -->

# The product page, part by part

What to **count**, **watch** and **try** on a product page, and the changes that usually follow. A
change belongs in a report only when this shop's numbers, recordings or pages point at it: these
are places to look, not a checklist to copy. Phones first: most shoppers are on one, a thumb at a
time, one screen at a time.

The question behind every part: **what does a shopper who wants this product need to press "add to
cart", and where do they not get it?** Comparing, reading and leaving to think are normal shopping.
A finding is something that got in the way: a button that did nothing, an answer the page did not
give, a variant that could not be chosen, a product that turned out to be sold out.

The queries named here are at the end of this file.

## The first screen on a phone

**Count**
- Where the name, price, the variant choice and the buy button fall against the 75 % and 50 % lines
  (`tracking_heatmap` with `device: "mobile"` and `image: true`). A buy button most views never
  reach is a finding, unless a sticky button does the job: look at its click rate.
- Product views on phones and how many end with an add to cart, against computers
  (`tracking_funnel` with `breakdown: "device"`, step 1 to 2; the query "Viewed, not added" per
  product).

**Watch** sessions that scroll down and back up and leave (`tracking_sessions` with
`reached_step: 1`, `not_step: 2`, `device: "mobile"`, `url` of the page).

**Try** the busiest product on a phone: what fills the first screen (pictures, a banner, the cookie
banner, a pop-up)? How many swipes to the price and the button?

**Changes that usually follow**
- On phones, in this order: picture, name, rating and price, variants, the button, delivery and
  returns, then the description.
- A sticky buy button once the real one scrolls away.
- Banners and badges below the button, not above the name.

## Choosing a variant and pressing the button

**Count**
- Presses of the buy button with no add to cart after them (the query "Pressed the button,
  nothing added"). A few percent is normal (a double press, a variant missing); a page or a device
  far above the rest is a lead.
- Clicks on sizes, colours and the quantity on the heatmap; `rage_clicks` and `dead_clicks` on
  product pages (`tracking_highlights` with `stage: "product"`).
- Product page forms in `tracking_forms` (variant selects, the quantity field): a high drop rate on
  a select is a variant shoppers could not get.

**Watch** the sessions the query lists, and highlights with `rage_clicks` or `dead_clicks` on a
product page: what did they press, and what did the page answer?

**Try** press the button without choosing a size or colour: is there a message, where, and does it
say what to do? Choose a variant that is out of stock: is it marked before it is chosen? Change the
quantity with the phone's keyboard.

**Changes that usually follow**
- A message next to the variant, in words ("Choose a size"), and the page scrolls to it.
- Sold-out variants shown as such (crossed out, "notify me"), not only after pressing.
- One variant chosen by default when there is only one, or when one sells far more.
- Variant names a shopper understands (a size in cm, a colour's name), not codes.

## Price, delivery and returns

The questions a shopper asks just before adding: what will it cost with delivery, when will it
arrive, can I send it back, can I pay in parts.

**Count**
- After a product page, the share that goes to a delivery, returns, payment, terms or contact page
  (`tracking_next_steps` with `point: "product"`; a page without a type is named by its path, e.g.
  `/delivery`). Many is a question the product page does not answer.
- Whether the page holds the answers at all (the query "Words on product pages", with the shop's
  words for delivery, returns, a free-delivery threshold, instalments).
- Clicks on the delivery and returns tabs or links on the heatmap, and how far down they sit.

**Watch** sessions that went from a product to the delivery or returns page and then left
(`tracking_next_step_detail` for that row).

**Try** on a phone: is the delivery cost or the free-delivery threshold, the delivery time and the
returns period visible near the button, or only in a tab, a footer link or the terms?

**Changes that usually follow**
- One line under the button: delivery cost (or "free from …"), when it arrives, returns in days.
- The same facts as on the delivery page, not a link to it.
- For baskets where it matters, how to pay in parts, next to the price.

## Photos and description

**Count**
- Clicks on photos, the gallery's arrows, zoom, tabs (description, specification, sizes) on the
  heatmap, and whether the shoppers who click them order more often (revenue per click against the
  page's).
- `long_look` in `tracking_highlights` (a minute or more on a product, nothing added).

**Watch** two `long_look` sessions: what did they scroll through, open, zoom into? Where on the page
was the cursor at the end (drawn in red in the screenshot)?

**Try** swipe the gallery on a phone, zoom, open each tab. Is the size, the material, what is in the
box, the dimensions there? Is a size guide one tap away?

**Changes that usually follow**
- The facts shoppers look for (size, dimensions, what is included, compatibility) as a short list
  near the top, not inside a long text.
- Photos that show the product in use and its size against something known.
- The size guide next to the size choice.

## Reviews and proof

**Count** clicks on the stars, the reviews tab or "read reviews" on the heatmap, and their revenue per
click; how many of the busiest products have reviews at all (live).

**Try** are the rating and the number of reviews near the price? Do they open on the same page?

**Changes that usually follow** the rating and the count next to the price, linked to the reviews;
asking buyers for a review after delivery. Only true numbers: no invented "bought 40 times today".

## Sold-out and unavailable products

**Count**
- Sessions on product pages that said the product is sold out, and whether they added anything else
  (the query "Sold out").
- Where those sessions came from: paid ads sending shoppers to a sold-out product cost twice
  (`tracking_sessions` with `entry_path` of the page and `channel`).

**Try** open a sold-out product from the list: what does the page offer (a similar product, a date,
"notify me"), and was it marked in the list before?

**Changes that usually follow** similar products in stock right under the message; "notify me";
sold-out products marked in lists and taken out of ads.

## Products viewed a lot and added rarely

**Count** the query "Viewed, not added": the busiest products and their add rate on phones and
computers. Compare a product with others of its kind and price, never with the shop's average: a
product far below its neighbours is the page to open.

**Watch** three sessions that viewed it and left (`tracking_sessions` with `url` of the page,
`reached_step: 1`, `not_step: 2`).

**Try** the page next to a similar product that sells: price, photos, delivery time, stock,
variants, reviews. Say what differs; the report may say "the price" only when a shopper's recording
shows it (left for a search, opened the cheaper one).

## Comparing similar products

**Count** `compared` in `tracking_highlights` (back and forth between two products) and
`list_ping_pong` in `tracking_behaviours` (several products opened from a list and left within
seconds). On a shop that lists every colour as its own product, this is shoppers comparing colours.

**Changes that usually follow** colours and sizes as variants of one product; "other colours" with
pictures next to the price; a short "which one is for me" table where two products are close.

## After pressing the button

**Count** on the heatmap, the clicks on what appears after the press (the panel's "go to cart" and
"keep shopping", its close button), against the presses of the buy button.

**Try** add on a phone: does the shopper see that it worked (a message, a panel, the cart count)?
Does a panel cover the page with no way to close it? Does it jump to the cart when the shopper wanted
to go on?

**Changes that usually follow** a clear confirmation with two buttons ("Go to cart", "Keep
shopping"); the cart count updated; nothing that blocks the page.

## Overlays and distractions

**Count** pop-ups and chat bubbles over the button or the price on the heatmap, and their click
rates; the cookie banner and a discount pop-up at once on arrival.

**Changes that usually follow** nothing floating over the buy button on phones; a pop-up later or on
leaving, never together with the cookie banner, never on arrival from an ad.

## Queries

For `sql_query`, one website at a time. `{tz:String}` and `{currency:String}` are filled in with the
shop's own. Every table holds consented, non-bot visits only. Filter on time first and write
`IN (SELECT …)`. Replace the `<…>` parts with literal values. One website runs at most two queries at
a time: send them one after another. Without SQL, take the same figures from the tools named under
each query.

### Viewed, not added

The busiest product pages and how often a view becomes an add to cart, on phones and in all. Needs
the shop to report adds to the cart (step 2 in `tracking_funnel`).

```sql
SELECT e.product_id AS product, any(toString(e.props.product.name)) AS name,
  round(any(toFloat64OrNull(toString(e.props.product.price))), 2) AS price,
  uniqExactIf(e.session_id, e.type = 'product_viewed') AS viewed_in,
  uniqExactIf(e.session_id, e.type = 'cart_added') AS added_in,
  round(added_in / viewed_in * 100, 1) AS add_pct,
  uniqExactIf(e.session_id, e.type = 'product_viewed' AND e.device_type = 'mobile') AS viewed_on_phone,
  round(uniqExactIf(e.session_id, e.type = 'cart_added' AND e.device_type = 'mobile')
    / greatest(viewed_on_phone, 1) * 100, 1) AS add_pct_phone
FROM events AS e
WHERE e.ts >= now() - INTERVAL 28 DAY AND e.type IN ('product_viewed', 'cart_added') AND e.product_id != ''
GROUP BY product
HAVING viewed_in >= 30
ORDER BY viewed_in DESC
LIMIT 20
```

Without SQL: `tracking_funnel` for the shop, and `tracking_heatmap` of one product page (its buy
button's click rate).

### Pressed the button, nothing added

Presses of the buy button on product pages with no add to cart in the same visit within a minute.
`<label>` is how the button's text starts, lower case, as the shop writes it ("dodaj do koszyka",
"add to cart"). Read it from the heatmap or the live page first: a bare word like "cart" also
matches "Go to cart", and some shops put the price after the label, which is why the query matches
the start.

```sql
SELECT c.device_type AS device, count() AS presses,
  countIf(NOT arrayExists(t -> t >= c.ts - INTERVAL 5 SECOND AND t <= c.ts + INTERVAL 60 SECOND, a.adds)) AS no_add_after,
  round(no_add_after / presses * 100, 1) AS no_add_pct,
  groupArrayIf(3)(c.session_id, NOT arrayExists(t -> t >= c.ts - INTERVAL 5 SECOND AND t <= c.ts + INTERVAL 60 SECOND, a.adds)) AS to_watch
FROM (SELECT session_id, ts, device_type FROM events
  WHERE ts >= now() - INTERVAL 28 DAY AND type = 'click' AND page_type = 'product'
    AND startsWith(lower(trimBoth(toString(props.text))), '<label>')) AS c
LEFT JOIN (SELECT session_id, groupArray(ts) AS adds FROM events
  WHERE ts >= now() - INTERVAL 28 DAY AND type = 'cart_added' GROUP BY session_id) AS a USING (session_id)
GROUP BY device
LIMIT 5
```

`to_watch` are sessions to open with `tracking_session_story`. Without SQL: `tracking_sessions` with
`clicked_selector` (the button's, from the heatmap), `clicked_path` and `not_step: 2`.

### Sold out

Product views where the page said the product is unavailable (from the page's product data), and
how many of those visits still added something:

```sql
SELECT toString(props.product.availability) AS availability, uniqExact(session_id) AS sessions,
  uniqExactIf(session_id, session_id IN (SELECT session_id FROM events
    WHERE ts >= now() - INTERVAL 28 DAY AND type = 'cart_added')) AS added_something,
  topK(5)(page_path) AS pages
FROM events
WHERE ts >= now() - INTERVAL 28 DAY AND type = 'product_seen' AND page_type = 'product'
GROUP BY availability
ORDER BY sessions DESC
LIMIT 10
```

Only `out_of_stock` (and `sold_out`, `discontinued`) is a sold-out page; `made_to_order` or
`preorder` is not. An empty `availability` means the shop's pages do not say; then search the page
text for the shop's words ("niedostępny", "out of stock", "ausverkauft") with the next query.

### Words on product pages

Text product pages held, read from recordings: delivery, returns, instalments, a free-delivery
threshold, "out of stock", a message after pressing the button. Put the shop's own words in the
list, in its language:

```sql
SELECT substring(t.text, 1, 100) AS text_seen, max(t.after_load) AS appeared_later,
  uniqExact(t.session_id) AS sessions,
  uniqExactIf(t.session_id, t.session_id IN (SELECT session_id FROM events
    WHERE ts >= now() - INTERVAL 28 DAY AND type = 'cart_added')) AS added_to_cart
FROM screen_text AS t
WHERE t.ts >= now() - INTERVAL 28 DAY
  AND t.page_load_id IN (SELECT page_load_id FROM events
    WHERE ts >= now() - INTERVAL 28 DAY AND type = 'page_view' AND page_type = 'product')
  AND multiSearchAnyCaseInsensitive(t.text, ['<word>', '<word>'])
GROUP BY text_seen
ORDER BY sessions DESC
LIMIT 20
```

Read it with care. A text on nearly every product page is a fixed block of the template, often in a
closed tab, a hidden panel or the privacy notice: it tells you the page holds it, not that shoppers
see it. Check on a phone where it sits. `appeared_later = 1` is text that came after the page loaded
(a message, a panel). `screen_text` holds only recorded visits, so counts are a floor.
