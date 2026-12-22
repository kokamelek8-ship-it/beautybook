# BeautyBook: Rules and User Flows

This document says **what version one must do**. It does not contain code. Business reasons are in [business.md](business.md) and visual rules are in [brand-book.md](brand-book.md).

## 1. Key words

| Word | Meaning |
|---|---|
| **Service** | Something a salon offers, with a price and a length, such as "Gel nails, €20, 60 minutes" |
| **Slot** | A free start time with one employee that is long enough for the service |
| **Booking** | One customer, one service, one employee, one date and time |
| **Cancellation limit** | How long before the appointment a customer can still cancel online |
| **No-show** | The customer did not come and did not cancel |

## 2. User roles

| Role | Who | Main purpose |
|---|---|---|
| **Customer** | Person booking a service | Find, book and manage their own appointments |
| **Salon Owner** | Runs a salon | Manage the salon page, services, staff and all its bookings |
| **Employee** | Works in a salon | See and manage their own calendar |
| **Admin** | BeautyBook team | Approve salons, solve problems, keep the platform safe |

Visitors without an account can look at salons and prices, but cannot book.

### What each role can do

| Action | Customer | Employee | Salon Owner | Admin |
|---|:---:|:---:|:---:|:---:|
| Search and view salons | Yes | Yes | Yes | Yes |
| Book for themselves | Yes | Yes | Yes | No |
| See bookings | Own | Own calendar | Whole salon | All, for support |
| Add a phone or walk-in booking | No | Own calendar | Whole salon | No |
| Cancel a booking | Own | Own calendar | Whole salon | Yes, with a reason |
| Mark completed or no-show | No | Own calendar | Whole salon | No |
| Block time off | No | Own calendar | Whole salon | No |
| Edit services, prices and hours | No | No | Yes | No |
| Invite or remove employees | No | No | Yes | No |
| Approve or suspend a salon | No | No | No | Yes |

## 3. Registration flows

### 3.1 Customer

```mermaid
flowchart TD
    A[Open Sign up] --> B[Enter name, email, phone and password]
    B --> C[Accept terms and privacy policy]
    C --> D{Details valid and email not used?}
    D -- No --> E[Show a clear message] --> B
    D -- Yes --> F[Send confirmation email]
    F --> G{Link opened within 24 hours?}
    G -- No --> H[Offer a new link] --> F
    G -- Yes --> I[Account active]
```

If the customer was in the middle of booking, take them back to the same service and time.

### 3.2 Salon Owner

```mermaid
flowchart TD
    A[Choose List your salon] --> B[Create account and confirm email]
    B --> C[Enter salon name, address, phone and business number]
    C --> D[Add opening hours, services, prices and photos]
    D --> E[Send for approval]
    E --> F{Admin check}
    F -- Changes needed --> G[Owner sees the reason and edits] --> E
    F -- Approved --> H[Salon page is live]
    H --> I[Owner invites employees]
```

### 3.3 Employee

1. The Salon Owner enters the employee's name and email.
2. The employee receives an invitation that is valid for 7 days.
3. They create a password and see their own calendar.
4. The owner sets their services and working hours. Customers can then book them.

Admin accounts are created only by the BeautyBook team. There is no public sign-up for them.

## 4. Booking flow

```mermaid
flowchart TD
    A[Search by city and service] --> B[Open a salon page]
    B --> C[Choose a service]
    C --> D[Choose an employee or Any available]
    D --> E[Choose a date and a free slot]
    E --> F{Signed in?}
    F -- No --> G[Sign in or register] --> H
    F -- Yes --> H[Check service, price, time and cancellation limit]
    H --> I[Press Confirm booking]
    I --> J{Slot still free?}
    J -- No --> K[Show the nearest free slots] --> E
    J -- Yes --> L[Booking confirmed]
    L --> M[Email to customer and notice in salon calendar]
    M --> N[Email reminder 24 hours before]
```

**How free slots are found:** salon opening hours, then the employee's working hours, minus existing bookings, breaks and time off. The remaining gap must fit the full length of the service.

**Phone and walk-in clients:** the owner or employee adds the booking by hand with a name and an optional phone number. It blocks the slot in the same way.

## 5. Cancellation flow

```mermaid
flowchart TD
    A[Customer opens My bookings] --> B[Press Cancel]
    B --> C{Before the cancellation limit?}
    C -- No --> D[Show the salon phone number and ask the customer to call]
    C -- Yes --> E[Ask: Are you sure?]
    E -- Keep it --> F[Nothing changes]
    E -- Cancel --> G[Booking cancelled]
    G --> H[Slot becomes free]
    H --> I[Email customer and notify salon]
```

**When the salon cancels:** the owner or employee gives a short reason. The customer gets an email straight away with a link to choose another time.

**To change the time:** in version one, the customer cancels and books again.

## 6. Booking statuses

```mermaid
stateDiagram-v2
    [*] --> Confirmed
    Confirmed --> CancelledByCustomer
    Confirmed --> CancelledBySalon
    Confirmed --> Completed
    Confirmed --> NoShow
    NoShow --> Completed: corrected within 24 hours
```

An Admin cancellation is saved as CancelledBySalon, with the reason and the Admin's name.

## 7. Business rules

| No. | Rule |
|---|---|
| **BR-01** | An employee can have only one booking at a time. If two people choose the same slot, the first confirmed booking wins. |
| **BR-02** | Customers can book only inside opening hours and the employee's working hours, and only when the whole service fits. |
| **BR-03** | A customer needs an account with a confirmed email to book online. |
| **BR-04** | A booking must be made at least 2 hours ahead and at most 60 days ahead. |
| **BR-05** | Customers can cancel online up to 24 hours before. A salon may choose 2, 12 or 24 hours. The limit is always shown before booking. |
| **BR-06** | A booking made after its cancellation limit has passed cannot be cancelled online. The customer is told this before confirming. |
| **BR-07** | The price and length are saved with the booking. Later price changes do not affect it. |
| **BR-08** | A customer can have at most 5 future bookings, and none that overlap. |
| **BR-09** | Only the salon can mark a no-show, and only after the start time. After 3 no-shows in 6 months on the platform, the customer cannot book online for 30 days. They can ask Admin to review this. |
| **BR-10** | A salon is visible only after Admin approval. A suspended salon receives no new bookings. |
| **BR-11** | Online booking needs an active Solo or Studio plan or a free trial. If the plan ends, the page stays visible, new online bookings stop and existing bookings stay valid. |
| **BR-12** | Removing an employee, service or opening day never deletes future bookings. The owner must move or cancel them first. |
| **BR-13** | A salon sees a customer's name, phone and booking history with that salon only. Employees see only their own clients. |
| **BR-14** | Customers pay at the salon. BeautyBook does not take payment for services. |
| **BR-15** | All times use the salon's local time, which matters for people booking from abroad. |

The numbers in BR-04, 05, 08 and 09 are first proposals. Check them in the salon interview.

## 8. Not included in version one

| Feature | Why it waits |
|---|---|
| iPhone and Android store apps | The website works on phones and is quicker to test |
| Online payments and deposits | Needs a payment provider available in both countries |
| Automatic SMS, Viber and WhatsApp messages | SMS costs more than our subscription; see [business.md, section 7](business.md#7-estimated-monthly-costs) |
| Reviews and ratings | Need enough real bookings and moderation |
| Moving a booking in one step | Cancel and book again is enough at first |
| Several services or people in one booking | Makes free-slot calculation much harder |
| Waiting list | Useful only when salons are often full |
| Loyalty points, gift cards and discounts | Not part of the main problem |
| Salons with several locations | First customers are small salons |
| Product shop and stock | A different business |
| Google Calendar connection | Can be added later |
| AI recommendations or chat | Not needed to test the idea |
| Macedonian language and denar prices | Arrive with phase 2, but all text must be easy to translate from the start |

## 9. Version one is ready when

- [ ] A customer can find a salon and book on a phone in under one minute.
- [ ] Two people can never book the same slot.
- [ ] A customer can cancel before the limit, and the slot becomes free.
- [ ] An owner can set up services, hours and one employee without help.
- [ ] Each role sees only what the table in section 2 allows.
- [ ] Every screen works at 360 px (phone) and 1280 px (computer) wide.

## 10. Decisions for the founder

These are recommendations until you confirm them.

- [ ] Start in Prishtina, then North Macedonia
- [ ] Confirm bookings instantly, without salon approval
- [ ] Require an account to book
- [ ] Use a 24-hour default cancellation limit
- [ ] Use the 3 no-shows rule
