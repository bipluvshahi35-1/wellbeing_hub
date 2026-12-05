# Week 4: Testing and evaluation

I used four methods, because each one catches different problems.

## Heuristic evaluation
I checked every page and the phone layout against Nielsen's 10 heuristics and WCAG 2.2. I found 8 issues and fixed all of them. The worst was that it wasn't clear which event you had picked on booking step 1. The others were unclear booking progress and optional fields, a booking link and event times that were hard to spot, and some smaller layout and spacing problems.

## Axe-core
I ran axe-core 4.10.2 against WCAG 2.2 A and AA on all 7 pages at 1280px and 375px, plus the error messages, the open menu and an open accordion. That made 18 page states, and none had a violation. Axe flagged one best-practice issue: the Contact page sidebar was an `<aside>` inside `<main>`, so I changed it to a `<section>`.

## Usability test (27 November 2026)
Three people who matched the personas did five tasks each while thinking aloud: George (70, Android tablet), Maya (32, Android phone) and Lucas (20, Windows laptop). No screen reader users took part.

| Task | Unaided / with help | Avg time | What happened |
|---|---|---|---|
| Find support for stress or anxiety | 3 / 0 | 0:48 | George took time reading descriptions |
| Book two places on the Walk & Talk | 2 / 1 | 2:26 | George hesitated over the event and wanted to be sure two places were picked |
| Find Saturday opening times | 3 / 0 | 0:39 | George looked under Contact first |
| Find who to call for help at night | 2 / 1 | 1:03 | George expected it under Contact |
| Find the next Repair Café | 3 / 0 | 0:50 | George had to scan several events |

SUS scores were 70.0 (George), 70.0 (Maya) and 97.5 (Lucas), which averages 79.2, above the usual 68. George said, "I just wanted to be sure I was booking the right thing." Lucas said, "The steps make sense, but I would remove one or two clicks."

## Cognitive walkthrough
I went through all 12 booking steps as George, asking at each one whether he would know what to do, notice the control, connect it to his goal and see his progress. Every step passed. Step 2 (choosing an event) and step 5 (number of places) were where he hesitated in the booking task, so I fixed those first in Week 5. He also needed a moment on the optional fields, and the reference number on the confirmation needed to be easy to find.
