# Kelsbridge Community Wellbeing Hub: website prototype

Prototype website for 505IT, HCI and Web Development (Community Wellbeing Hub scenario). It is built with plain HTML, CSS and JavaScript. There are no frameworks, no build step, and it works offline.

## How to view it

1. Unzip the folder.
2. Open **`index.html`** in a modern browser (Chrome, Edge, Firefox or Safari).

If the browser blocks local files for any reason, run a small local server from this folder instead:

```
python -m http.server 8000
```

Then go to http://localhost:8000.

To check the mobile and tablet layouts, press F12 and turn on device mode (Ctrl+Shift+M).

## Pages

| Page | Contents |
|---|---|
| `index.html` | What the hub is, opening times, quick links, the six service areas, the next three events and recent stories |
| `services.html` | Service directory: accordion with category filter buttons |
| `events.html` | Month calendar and event list, filtered by date and category |
| `booking.html` | Booking form: three steps (choose event, your details, check and confirm) |
| `news.html` | News and community stories |
| `contact.html` | Contact form, urgent helplines, address and phone |
| `accessibility.html` | Accessibility statement and privacy notice |

## Things to try

- Make the window narrow and use the **Menu** button. Escape closes it.
- On **Services**, use the filter buttons, then open a section. `services.html#later-life` opens that section directly.
- On **Events**, click a highlighted date to see that day's events, or change month with the arrow buttons.
- On **Book a place**, press Continue without filling anything in to see the error messages. Go back a step to check that your answers are kept.
- On **Contact**, send the form empty to see the validation.

## UI patterns used

- Cards for the service areas, events and stories
- Accordion for the service directory
- Multi-step wizard for booking
- Calendar for picking an event date
- Hamburger menu for mobile navigation

## Files

```
*.html               the seven pages
css/styles.css       all styles
js/events-data.js    the events programme plus date helpers
js/main.js           menu, accordion, filters, calendar, contact form
js/booking.js        booking wizard
images/favicon.svg   site icon
```

## Known limitations

- There is no backend. Forms check your input and show a confirmation, but nothing is stored or sent. Booking reference numbers are made up.
- Event dates are worked out from today's date, so the calendar always shows upcoming events.
- The calendar is used with Tab and Enter. The arrow keys don't move between days.
- The event list, calendar and booking options need JavaScript. Without it, the page shows a phone number to call instead.

## Notes

Kelsbridge is a fictional place. The 01632 960xxx phone numbers are reserved by Ofcom for fiction. The national helplines on the contact page (999, 111, Samaritans, Shout, Refuge and Age UK) are real and are included on purpose.
