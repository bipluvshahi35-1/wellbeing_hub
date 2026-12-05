# Week 2: Design reference and options

## Design reference
I wanted the site to feel like a public service people can trust, without feeling cold. I compared the GOV.UK Design System, Haven (Drupal) and Kindwell (Framer); my notes are in [template.html](template.html). I picked GOV.UK as the reference because the hub is council run and its patterns for forms, error messages and step-by-step questions are already tested. I didn't copy its look. My own navy and warm red colours, cards and simple illustrations make it friendlier.

## Two options
I drew two layouts, each for desktop and phone.

### Option A: card grid
![Option A wireframe](option-a-wireframe.png)

A large image and headline, a grid of service cards, and one long booking form further down the page. On a phone, a bottom tab bar (Home, Find, Book) replaces the top menu. It feels welcoming, but there are too many cards at once, and one long form makes mistakes easy.

### Option B: text first with tabs
![Option B wireframe](option-b-wireframe.png)

A GOV.UK-style page with six category tabs, a text list of services under the open tab, and a plain list of events. It is the easiest to build, but it feels dense, the six tabs overflow on a phone, and there is no calendar.

## What I chose and why
Neither option worked well enough on its own, so I combined them into a third design, Option C (the guided hybrid, hand-drawn in Figure 3 of the report). It keeps the service cards and warmth from A and the plain text and clear structure from B. It also adds what both were missing: quick links (Find a service, Events, Book a place), a "Get support" button in the header, a calendar next to the event list, and a 3-step booking form instead of one long one. On a phone, a Menu button and accordions keep each screen short.

I scored all three from 1 (worst) to 5 (best):

| Criterion | A: Card grid | B: Text first | C: Guided hybrid |
|---|---|---|---|
| Accessibility (WCAG 2.2 AA) | 4 | 4 | 5 |
| Low digital literacy | 3 | 2 | 5 |
| Mobile responsiveness | 4 | 3 | 5 |
| Booking error prevention | 3 | 2 | 5 |
| Event discovery | 4 | 3 | 5 |
| Engagement / warmth | 4 | 2 | 5 |
| Build complexity (higher = simpler) | 4 | 5 | 3 |
| Total | 26/35 | 21/35 | 33/35 |

Option C won with 33 out of 35. Its only low score was build complexity, and that affects me as the developer, not the people using the site.
