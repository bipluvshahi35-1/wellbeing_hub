# Part 6

# Usability evaluation and final changes
After Version 3, I evaluated the site in several ways, because each method finds different problems.

# Methods
- **Heuristic evaluation:** checked every page and the mobile layout against Nielsen's 10 heuristics and WCAG 2.2, and rated each issue High, Medium or Low
- **Automated accessibility check:** ran axe-core 4.10.2 against WCAG 2.2 A and AA on all 7 pages at 1280px and 375px, plus the error messages, the open menu and an open accordion (18 page states)
- **Think-aloud usability test:** 3 participants who matched the personas, 5 tasks each, then the System Usability Scale (SUS) questionnaire
- **Cognitive walkthrough:** all 12 booking steps, done from George's point of view

# Heuristic evaluation
Found 8 issues, and all of them were fixed:

| Issue | Severity / heuristic | Fix |
|---|---|---|
| Not clear which event was selected on booking step 1 | High, H1 visibility of system status | Made the selected state clearer |
| Booking progress and optional fields were unclear | Medium, H1 and H5 error prevention | Step labels, a review step, and "(optional)" on optional fields |
| Key information was hard to spot | Medium, H4 and H2 | Made the main booking link more visible, and made event dates and times stand out |
| Smaller fixes | Medium/Low, H6 and WCAG 1.4.10 | Short descriptions under the service category headings, contact details grouped together, more space between buttons on narrow screens |

# Axe-core results
No WCAG 2.2 A or AA violations in any of the 18 page states. It found one best-practice issue: the sidebar on the Contact page was an `<aside>` landmark inside `<main>`. I changed it to a `<section>`.

# Usability test (27 November 2026)
| Participant | Matches persona | Device |
|---|---|---|
| George, 70 | Low digital confidence | Android tablet |
| Maya, 32 | Shift worker | Android phone |
| Lucas, 20 | Confident student | Windows laptop |

No screen reader user took part.

| Task | Unaided / with help | Average time | What happened |
|---|---|---|---|
| T1: Find support for stress or anxiety | 3 / 0 | 0:48 | George took time to read the service descriptions. Maya and Lucas used the categories |
| T2: Book two places on the Walk & Talk | 2 / 1 | 2:26 | George hesitated at choosing the event and wanted to be sure two places were selected |
| T3: Find Saturday opening times | 3 / 0 | 0:39 | George looked under Contact first |
| T4: Find who to call for help at night | 2 / 1 | 1:03 | George expected the number under Contact. It could be easier to find from the home page |
| T5: Find when the next Repair Café is | 3 / 0 | 0:50 | George had to scan several events |

**SUS scores:** George 70.0, Maya 70.0, Lucas 97.5. **Average 79.2**, which is above the usual average of 68.

Quotes:
- "I just wanted to be sure I was booking the right thing." (George)
- "The steps make sense, but I would remove one or two clicks." (Lucas)

# Cognitive walkthrough (George, booking a place)
At each of the 12 steps I asked: will he know what to do (Q1), will he notice the control (Q2), will he connect it to his goal (Q3), and can he see his progress (Q4)? All 12 steps passed. These steps had notes:

| Step | Result | Note |
|---|---|---|
| 2. Choose an event | Passed Q1–Q4 | The selected option could be more noticeable |
| 5. Choose how many places | Passed Q1–Q4 | He wanted to be sure two places were selected |
| 6. Optional phone, postcode and age group | Passed Q1–Q4 | Unsure at first, then saw they were optional |
| 9. Access needs and notes (optional) | Passed Q1–Q4 | Took a moment to decide whether to add a note |
| 12. Read the confirmation | Passed Q1–Q4 | Reassuring, but the reference number should be easy to find |

Steps 2 and 5 match where George hesitated in task T2, so I fixed those first.

# Changes made after testing
| Problem | Change | Where in the code |
|---|---|---|
| Selected event did not stand out (T2, step 2) | A "Selected" badge on the chosen event and a short instruction above the list | `booking.html`, `js/booking.js`, `css/styles.css` |
| Unsure whether places include yourself (T2, step 5) | Hint: "Include yourself. For example, choose 2 places if you are bringing one other person." | `booking.html` |
| Reference number should be easy to find (step 12) | Made the reference number bigger | `css/styles.css` (`.ref-code`) |
| Urgent help was hard to find from the home page (T4) | "Get support now" quick link on the home page goes straight to the urgent helplines | `index.html` |

Still to do: larger text on small screens (George's comment on Version 3).

# Limitations
- Only 3 testers (Nielsen recommends 5), all on the same day, and no screen reader users
- Axe only finds some problems, so I cannot say the site fully meets WCAG 2.2 AA
- No back end, so bookings are not saved and booking references are made up

# Next steps
- Retest with more people, including assistive technology users
- Arrow key navigation in the calendar
- A back end so bookings are saved and the number of places updates live
