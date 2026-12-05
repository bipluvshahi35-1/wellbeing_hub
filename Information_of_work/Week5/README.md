# Week 5: Final changes and robustness review

## Changes after testing
| Problem from Week 4 | Change |
|---|---|
| The chosen event didn't stand out | A "Selected" badge on the chosen event and a short instruction above the list |
| George wasn't sure if places included himself | Hint under the question: "Include yourself. For example, choose 2 places if you are bringing one other person." |
| The booking reference should be easy to find | Made the reference number bigger |
| Urgent help was hard to find from the home page | A "Get support now" quick link that goes straight to the helplines |
| Home said mental health support takes "two weeks" but Services said "7 days" | Both now say 7 days |

## Robustness review (3 December 2026)
I turned JavaScript off to see what still works. All text, opening times, the address, contact details, helplines and the desktop menu still work. The home and booking pages show a message asking people to call instead.

Some things break:
- On screens under 1024px the Menu button does nothing, so only the footer links are left.
- Services sections stay closed and can't be opened.
- The events calendar is empty and its loading message is squeezed into a narrow column.
- The booking Continue button shows but does nothing.
- The contact form reloads the page and loses the message.

Screenshots: [home](images/home-no-js.png), [services](images/services-no-js.png), [events](images/events-no-js.png), [booking](images/booking-no-js.png).

## Limitations
- There is no back end, so bookings and messages aren't saved and booking references are made up.
- The calendar only works with Tab and Enter, not the arrow keys.
- Only 3 people tested it, all on one day, and none used a screen reader, so I can't claim it fully meets WCAG 2.2 AA.
- The illustrations are placeholders, there's no dark mode, and George still wants bigger text on small screens.

## Next steps
- Open the Services sections by default and close them with JavaScript, make the phone menu work without JavaScript, and hide Continue when JavaScript is off.
- Add arrow keys to the calendar and a back end for real bookings.
- Test again with more people, including screen reader users.
