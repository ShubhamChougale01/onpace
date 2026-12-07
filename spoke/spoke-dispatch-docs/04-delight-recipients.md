# Delight recipients

- **Path:** `/dispatch/delight-recipients`
- **Title:** Dispatch | Branded delivery notifications
- **Eyebrow:** DELIGHT RECIPIENTS

---

## Part 1 — Content and features

### Hero
- **H1:** Build a brilliant recipient experience
- **Sub-copy:** reassure and delight recipients with clear, timely updates and friction-free customer service.
- **Visual:** a phone-style **delivery-complete card**: "Package delivered!", "Delivery successful · 9:41 AM", "Your order was delivered", a driver note ("Left at the door, supervised by your cat"), then Handled by (courier name), Recipient, Address, From (seller).

### Stat band and testimonial
Animated counters (cost reduction, hours saved). Testimonial from a UK company owner on professional delivery notifications.

### Section: NOTIFICATIONS — "Send automatic delivery updates"
- Send by **SMS or email**; customise, set up and send recipient notifications.
- Chips: **Tracking page** · For pickups and deliveries · **Custom fields** · Send by email or SMS.
- **Customise your messages:** a message editor with inline merge-field tokens (rendered as coloured chips inside the sentence). Example template structure: greeting with *customer name*, order from *seller name*, delivery window between *earliest time* and *latest time* by *team name*, and a *tracking link*.
- **Available custom fields:** Driver name, Seller name, Position in queue, Seller order ID, Products, Tracking link, Earliest time, Latest time, Date, plus customer name and team name.
- **Worldwide coverage:** notifications in any language or location by SMS, email or both (local rates apply). Language chips such as Português, Română, Deutsch.

### Features implied (for a clone)
Notification templates per delivery type and status, merge fields, SMS (Twilio) and email channels, multi-language templates, public tracking page per stop with ETA, driver location, queue position, recipient instructions.

---

## Part 2 — Front-end look

- Hero built around a **phone-style notification card** (labels over values: Handled by, Recipient, Address, From). Colours of the success state were not measured.
- Template editor shows a sentence with **inline merge-field tokens**; the available fields are listed as separate tokens. Token colours not measured.
- Language options (Português, Română, Deutsch) appear as a row of chips.
