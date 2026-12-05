# Part 5

# Design iterations (Versions 1–3) and design critique

# The three versions
Each version was checked by someone who matched one of the personas (see [phase4](../phase4/README.md)).

| Version | What changed | Feedback |
|---|---|---|
| 1 | Home page with service cards, navigation and event highlights | Maya liked the cards but wanted the opening times and booking to be easier to spot |
| 2 | Clearer categories, buttons and event list | Lucas found it quicker to scan but wanted a clearer booking step indicator |
| 3 (final) | Clearer booking steps, stronger headings, consistent buttons, better spacing on mobile | George found the steps easier to follow, but felt some text could be bigger |

# What I did
- Kept the site as 7 separate pages, because each page does one clear job (find a service, see events, book, read news, get in touch, read the accessibility statement)
- Made every page use the same flat navy style, the same header with a "Get support" button, and the same footer
- Made changes from the usability testing feedback and the personas (see phase4)
- Checked how the site behaves if JavaScript fails (robustness review, 3 December 2026)

# Screenshots
| Page | Image |
|---|---|
| Home | ![Home](images/home.png) |
| Services | ![Services](images/services.png) |
| Events | ![Events](images/events.png) |
| Events calendar | ![Events calendar](images/events-calendar.png) |
| Book a place | ![Book a place](images/booking.png) |
| News | ![News](images/news.png) |
| Contact | ![Contact](images/contact.png) |
| Accessibility | ![Accessibility](images/accessibility.png) |

# Changes made across the versions
| Problem (and where it came from) | Change made |
|---|---|
| Testers did not know if they needed a GP referral before getting in touch | Home page says "you don't need a referral from your GP", and every service shows Who, Where, Cost and Wait |
| Some testers would rather phone than use a form | Added "Prefer to talk to someone? Call 01632 960123" under the home page buttons, and a phone number next to every form |
| On the home page, "Explore this service" opened the Services page but the right service was still closed | The link now opens that service straight away (for example services.html#later-life) |
| Testers got stuck on the calendar after picking a date and a category, and nothing matched | Added a "Clear date and category filters" button and a "No events match this filter" message |
| Going back a step in booking lost what testers had typed | Answers are now kept when you go back a step |
| The form showed red errors while testers were still typing | Errors now only show after you press Continue or Send, and the cursor jumps to the first problem |
| If the events did not load, the space was just empty | Added "If this message stays, please call 01632 960123" and a no-JavaScript message on the home and booking pages |

I also tried a brighter teal and green colour scheme, but I went back to navy because it felt more like a trustworthy council service, and every colour pair passes WCAG AA contrast.

# Robustness review (JavaScript turned off)
| What still works | What breaks |
|---|---|
| All page text, headings, opening times and the address | On a phone or tablet (under 1024px wide) the Menu button does nothing, so the menu stays hidden. Only the footer links are left |
| The menu on a laptop or desktop screen | Services: all six sections stay closed and cannot be opened, so the details, cost and wait times are hidden. The filter buttons do nothing |
| Footer "Explore" links on every page | "Explore this service" links go to the Services page, but the service stays closed |
| Home page: the six service cards, quick links and stories | Events: the calendar shows "Month" with no days, and the filter buttons do nothing |
| Home page: the "JavaScript is switched off" message with a phone number and email | Events: the "Loading events… please call" message stays, but it is squeezed into a very narrow column, one or two words per line |
| Booking: the "This booking form needs JavaScript, please call" message | Booking: the "Continue" button is still shown but does nothing |
| Contact details, the urgent help box and all the helplines | Contact form: "Send message" just reloads the page, the message is lost and no error or thank-you shows |
| The accessibility statement and news page | |

Evidence: [services-no-js.png](images/services-no-js.png), [events-no-js.png](images/events-no-js.png), [booking-no-js.png](images/booking-no-js.png) and [home-no-js.png](images/home-no-js.png).

# Design critique
- The home page said mental health support was "usually within two weeks", but the Services page said "usually a first appointment within 7 days". **Fixed:** both now say 7 days.
- The calendar only works with Tab and Enter. The arrow keys do not move between days.
- The illustrations are simple placeholders, not real photos of the hub.
- There is no dark mode yet.
- George wanted bigger text on small screens. This is still planned.

# Reflection
Versions 2 and 3 made the site clearer for people who are not sure where to start, like George, and easier to finish on a phone for people like Maya. The robustness review showed that the site handles JavaScript failing better than most: the home page and booking page tell the user to phone instead. But the Services page hides all its details, the events message is squashed, the phone menu disappears and the contact form loses the message with no explanation.

Next: show the Services sections open by default and close them with JavaScript, make the phone menu work without JavaScript, fix the width of the events loading message, hide the Continue button when JavaScript is off, and make the waiting times match on every page (done).

The full evaluation and the changes made after user testing are in [phase6](../phase6/README.md).
