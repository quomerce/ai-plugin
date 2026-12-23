<!-- Copied from shared/purchase-path-stages.md by scripts/sync-shared.mjs. Edit that file, not this one. -->

# What to check, step by step

Each step of the way from the cart to the order lists what to **count**, what to **watch**, what to
**try** on the live shop, and the changes that usually follow. Adding to the cart, the step before,
belongs to the product page checklist. A change belongs in the report only when this shop's numbers,
recordings or pages point at it: these are places to look, not a checklist to copy. Phones first.

Two ideas run through all of them:

- **No surprises at the end.** A cost, a rule or a requirement the shopper meets only in the last
  steps (delivery cost, a minimum order, an account, a method that is not there) loses shoppers who
  had already decided.
- **Leaving is not a problem by itself.** Many shoppers put things in the cart to compare, to save
  them, or to wait for payday. A finding needs what they met: an error, a cost, a field that refused,
  a method that failed. Seen in recordings, tried live.

The queries named here are in `references/purchase-path-sql.md`.

## The cart

**Count**
- Of the shoppers who added to the cart, how many start checkout, on phones and computers
  (`tracking_funnel` with `breakdown: "device"`, step 2 to 3).
- After the cart: checkout, back to a product or a list, a delivery, returns or terms page, sign-in,
  or nothing (`tracking_next_steps` with `point: "cart"`).
- Products taken out of the cart, and whether those visits still ordered (the query "Taken out of
  the cart"); `cart_removed` and `left_cart` in `tracking_highlights`.
- Baskets just under the free-delivery threshold (the queries under "Basket size").
- The discount code field: how many start typing in it and how many leave after it
  (`tracking_forms`, the cart's form with the code field: its `drop_rate`). A shopper who types a code
  and leaves often went to look for one.
- Messages the cart showed: a code not valid, a minimum order, a product no longer available (the
  query "Messages in the cart").

**Watch** `left_cart` and `cart_removed` in `tracking_highlights`; sessions that left after the code
field; sessions that went from the cart to the delivery page and left
(`tracking_next_step_detail`).

**Try** on a phone, with the best seller in the cart: is the total with delivery shown, or "from …",
or nothing? Is the free-delivery threshold there, and how far away? Change the quantity, remove the
product, type an obviously wrong code and read the message. Where is the button to go on: on the
first screen, or under suggestions and banners?

**Changes that usually follow**
- The delivery cost, or the cheapest option and the free-delivery threshold, in the cart.
- "You are 23 zł from free delivery", when many baskets fall just under it.
- On phones, the button to checkout on the first screen and sticky.
- The code field behind a link ("Have a code?"), so shoppers without one are not sent to look.
- A message for a code that does not work that says why (expired, a minimum, not for this product).
- At most one suggestion, of what buyers really buy together; nothing that pushes the button down.

## Checkout: the form

**Count**
- The checkout form in `tracking_forms`: each field's `drop_rate` (the last field before leaving),
  `error_rate` and the `messages` shoppers saw, `refill_rate` (typed again), `blank_rate`, and the
  form's completion on phones and computers. A field whose drop or error rate stands far above the
  others is a lead; name it by its label on the live page, never by its technical name.
- `form_pause` (20 s or more before typing in a field) and `form_errors` in `tracking_highlights`,
  each with the field as `place`.

**Watch** two or three sessions from `form_errors` or `form_pause` at the field with the highest drop
rate. Checkout pages are masked in recordings: what the shopper typed shows as `*`, so watch what
the page answered (a message, a field marked red, the button doing nothing). In recordings made
before 23 December 2026, typed text shows only once the shopper leaves the field, so a field
filled just before pressing the button can look empty. An empty-looking field is not proof the
shopper skipped it: `tracking_forms` (its `blank_rate`) and the page's answer are the evidence.

**Try** fill it on a phone with plainly fake data (`references/live-testing.md`): the keyboard for
the e-mail, phone and postcode fields; whether the phone's autofill fills the name and the address;
which fields are required; how the phone number must be written (with or without the country code,
spaces); send it once empty and once with one mistake, and read where the messages appear and what
they say; whether what was typed stays after a mistake. Count the fields a shopper must fill.

**Changes that usually follow**
- Fewer fields: the delivery address the same as the billing one by default; company and tax fields
  only behind "I need an invoice"; one name field where the shop does not need two.
- The right keyboard and autofill on every field.
- A message next to the field, in plain words, saying what to change; what was typed stays.
- Accept the phone number in any common format and clean it up, rather than refuse it.

## Checkout: delivery

**Count**
- Delivery methods chosen and how many of those visits ordered (the query "Delivery choice").
  A method chosen often and ordered rarely is a lead (a cost that appears late, a pickup map that does
  not work on phones).
- The delivery field in `tracking_forms` with a high `refill_rate`: shoppers switching back and
  forth.
- From checkout to a delivery page and out (`tracking_next_steps` with `point: "checkout"`).

**Watch** sessions that chose the method that orders least and left.

**Try** each method on a phone up to its last field: does its cost show before it is chosen? Does a
pickup-point map open, search by postcode and close on a phone? Does a method disappear or the cost
change after the address?

**Changes that usually follow** the costs next to each method before it is chosen; the method most
buyers choose first; a pickup-point map that works on phones, or a list by postcode; the delivery
date next to the method.

## Checkout: signing in or buying as a guest

**Count**
- From the cart or checkout to a sign-in or account page (`tracking_next_steps` with `point: "cart"`
  or `"checkout"`: the `account` row), and from there on (`point: "account"`).
- The sign-in form in `tracking_forms`: starts against completions; the password field's drops;
  how many use "forgot password" (its own form).

**Watch** two sessions that went from the cart to the sign-in page and never reached checkout.

**Try** go to checkout with an empty browser: is buying without an account offered, and is it the
first option? Is an account required, or a password asked in the middle of the form?

**Changes that usually follow** buying as a guest first and clearly; an account offered after the
order with one tick; signing in without leaving the checkout; a clear "forgot password".

## Payment

**Count**
- `stuck_at_payment` in `tracking_funnel`: shoppers whose last three or more tries to pay ended with no
  order, by method, device and browser, whether they came back from the payment page, the value of
  their checkouts, and example sessions. `available: false` means the shop does not report sending
  shoppers to pay.
- Each payment method's share of orders: `tracking_funnel` with `breakdown: "payment_method"`; the
  `payment_method` kind in `tracking_leaks` names a method that orders far less than the others.
- `left_payment` (chose how to pay and did not order; `place` is the method) and `paid_again` in
  `tracking_highlights`.
- After coming back from the payment page: the cart, checkout again, or nothing
  (`tracking_next_steps` with `point: "payment"`).

**Watch** the example sessions of `stuck_at_payment` and the `left_payment` group of the worst method:
what did the shopper see when they came back?

**Try** each method on a phone up to the provider's page only: does it open, with the right amount?
Go back with the browser's back button: is the cart still there, is there a way to try another
method? Never pay.

**Changes that usually follow**
- After a failed payment, a page that keeps the order and offers to pay again or with another method.
- The methods shoppers use most first; a method that fails on one device or browser fixed with the
  provider, or hidden there until it is.
- Ask the payment provider for the reasons payments were refused; the shop's admin often has them.

## After the order

**Count** the `tracking_gap` kind in `tracking_leaks`: shoppers on the thank-you page with no order
reported. That is missing data, not lost money: the order figures are too low. The same when step 4
or the orders are far below what the shop's own admin shows.

**Changes that usually follow** a finding for **Tracking setup** only when the gap hides the answer
(orders not reported from one payment method); otherwise one line under **Limits**.

## Small things that break the way

- Errors on cart and checkout pages that cost orders: `tracking_issue_groups` with
  `status: "priority"` and `section: "sales"`, and the `checkout_error` kind in `tracking_leaks`, with
  the sessions they hit. Mention an error only when it breaks something a shopper meets.
- Going back and forth: `tracking_journeys` with `direction: "order"`, and `came_back` in the
  highlights (the checkout entered twice).
- The back button that empties the form or the cart; a session that ends while the shopper pays; the
  cookie banner over the order button on phones (live).
