# Week 2: Design reference and options

## Design reference
I wanted the site to feel like a public service people can trust, without feeling cold. I compared the GOV.UK Design System, Haven (Drupal) and Kindwell (Framer). I picked GOV.UK as the reference because the hub is council run and its patterns for forms, error messages and step-by-step questions are already tested. I didn't copy its look. My own navy and warm red colours, cards and simple illustrations make it friendlier.

## Three options
I drew three layouts, each for desktop and phone.

### Option A: card grid
![Option A wireframe](option-a-wireframe.png)

A large image and headline, a grid of service cards, and one long booking form further down the page. On a phone, a bottom tab bar (Home, Find, Book) replaces the top menu. It feels welcoming, but there are too many cards at once, and one long form makes mistakes easy.

### Option B: text first with tabs
![Option B wireframe](option-b-wireframe.png)

A GOV.UK-style page with six category tabs, a text list of services under the open tab, and a plain list of events. It is the easiest to build, but it feels dense, the six tabs overflow on a phone, and there is no calendar.

### Option C: guided hybrid
![Option C wireframe](option-c-wireframe.png)

A mix of A and B. It keeps the service cards and warmth from A and the plain text and clear structure from B, then adds what both were missing: a "Get support" button in the header, opening times next to the headline, quick links (Find a service, Events, Book a place), a calendar beside the event list, and a 3-step booking form instead of one long one. On a phone, a Menu button and accordions keep each screen short.

## What I chose and why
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

I chose Option C. It scored 33 out of 35 and was the best for people who aren't confident online, like George, because the accordions and the 3-step form show only a little at a time. Its only low score was build complexity, and that affects me as the developer, not the people using the site. The built site follows this sketch closely. The only big addition is the "Get support now" quick link on the home page, added after testing (see [Week 5](../Week5/README.md)).
