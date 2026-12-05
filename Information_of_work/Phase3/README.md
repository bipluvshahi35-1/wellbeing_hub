# Design options and wireframes

# Three options
Before drawing detailed wireframes, I sketched three different ideas for desktop and phone:

- **Option A: Card grid.** A big image and headline over a grid of service cards, with one long booking form further down. On a phone there is a bottom tab bar (Home, Find, Book). Welcoming, but too many cards at once.
- **Option B: Text-first with tabs.** A GOV.UK-style page with six category tabs and a plain list of events. Simple to build, but dense, the tabs overflow on a phone, and there is no calendar.
- **Option C: Guided hybrid.** Intro beside the opening times, a Support button in the header, quick links, service cards, and a calendar next to an event list. On a phone it uses a Menu button, accordions and a "Step 1 of 3" booking form.

I scored each option from 1 (worst) to 5 (best):

| Criterion | A: Card grid | B: Text-first | C: Guided hybrid |
|---|---|---|---|
| Accessibility (WCAG 2.2 AA) | 4 | 4 | 5 |
| Low digital literacy | 3 | 2 | 5 |
| Mobile responsiveness | 4 | 3 | 5 |
| Booking error prevention | 3 | 2 | 5 |
| Event discovery | 4 | 3 | 5 |
| Engagement / warmth | 4 | 2 | 5 |
| Build complexity (higher = simpler) | 4 | 5 | 3 |
| **Total** | **26/35** | **21/35** | **33/35** |

I chose **Option C**. It was the hardest to build, but that only affects me as the developer, not the users. The wireframes below are Option C.

# Home

![Home page wireframe](Home-wireframe.png)

Navigation bar with the logo, menu links and a "Get support" button, an intro section with Find a service and See what's on buttons, an opening times box, four quick links, the six service areas, upcoming events, stories and a footer.

# Services

![Services page wireframe](services-wireframe.png)

Category filter buttons and an accordion. Each service opens to show what is available, who it is for, where, cost and wait, with Book and Ask a question buttons.

# Events

![Events page wireframe](events-wireframe.png)

A month calendar where days with events are marked, category filters, a list of events with Book buttons, an access box and the 3 booking steps.

# Booking

![Booking page wireframe](book-page-wireframe.png)

Step 1 of the 3-step booking form (choose an event), with a progress indicator so users know where they are.

The wireframes were made as simple box drawings before any colour, icons or illustrations were added. The built site follows them closely. The only big addition is the "Get support now" quick link on the home page, which was added after user testing (see [phase6](../phase6/README.md)).
