# Standup Alibi Sprint — progress

Competition: `u-lively-coyote-81-standup-alibi-sprint-7a5a6101` ($2, free).
Deadline: 2026-12-02T12:20:00Z (19:20 WIB). Blind rounds, 2,646 submissions,
no visible rank #1 — designed from the judge brief in RULES.txt.
Gate: UTF-8, 1–180 characters, not whitespace-only. Judge (pairwise, no ties)
weighs in order: (1) really an excuse for missing morning standup;
(2) unexpected twist that still sounds like something a real person would say;
(3) lands in one breath, payoff inside the sentence; (4) specific and concrete
detail, not a vague apology; (5) fresh wording, reads well out loud, no clichés
(alarm, traffic, sick, overslept, dog ate homework, internet down).
Target length: ~90–140 characters.

## 10 candidate lines (char counts verified with Node)

1. **140 chars** — "I missed standup because the lift doors opened on the wrong floor and I gave my update to a yoga class that nodded politely for ten minutes."
   **PICKED.** Hits all five criteria: unmistakably a standup excuse; the twist
   (delivering the update to a yoga class) is genuinely unexpected yet told in
   a deadpan, believable voice; one breath with the payoff at the end; three
   concrete details (wrong floor, yoga class, ten minutes of polite nodding);
   fresh wording, no cliché anywhere, and it reads aloud in a single natural
   breath.

2. **134 chars** — "I missed standup because my smart lock picked 8:59 to update its firmware, and I spent the meeting negotiating with my own front door."
   Cut. Strong twist and concrete (8:59, firmware), but "negotiating with my
   own front door" is a punchline that asks the reader to imagine the scene
   rather than showing it; the yoga-class line shows the payoff directly.

3. **147 chars** — "I missed standup because my phone autocorrected "joining standup" to "joining a standup comedy open mic" and my calendar booked me a stage instead."
   Cut. Clever wordplay on "standup", but autocorrect jokes are a well-worn
   genre (criterion 5), and at 147 chars it is the longest of the finalists
   without being the funniest.

4. **109 chars** — "I missed standup because my toddler changed my laptop password to "dinosaur" and then forgot how to spell it."
   Cut. Concrete and believable, but the twist is mild — a locked laptop is a
   familiar shape of excuse, and the payoff ("forgot how to spell it") lands
   softly compared with the yoga class.

5. **149 chars** — "I missed standup because the fire alarm test evacuated the whole building this morning, and my laptop is still on the third floor pretending to work."
   Cut. Vivid and concrete, but "pretending to work" is a second joke that
   dilutes the excuse itself, and at 149 chars it is long for its punch.

6. **162 chars** — "I missed standup because my neighbour's drone delivered his parcel to my balcony, and I spent the meeting window explaining to a hovering robot that I am not him."
   Cut. Funny image, but 162 chars is near the 180 cap and the sentence needs
   two clauses to land; the payoff ("I am not him") is good but the setup is
   the longest of the ten.

7. **128 chars** — "I missed standup because the plumber arrived at 9:00 sharp, and my bathroom chose this morning to leak directly onto the router."
   Cut. Concrete (9:00 sharp, leak onto the router), but the twist is thin —
   a plumber visit is an ordinary, almost expected excuse, so criterion 2 is
   the weakest here.

8. **158 chars** — "I missed standup because the elevator stopped between floors and the only witness was the building's parrot, which kept repeating my status update back at me."
   Cut. The parrot repeating the status update is a great image, but 158 chars
   and a talking-parrot premise strain criterion 2's "sounds like something a
   real person would say" — a building with a parrot is a stretch too far.

9. **132 chars** — "I missed standup because my cat walked across the keyboard, unmuted me mid-shower, and I spent the whole call hiding behind a towel."
   Cut. Reads well and the towel image is vivid, but the cat-on-keyboard is a
   tired internet trope (criterion 5), and "mid-shower" nudges the line toward
   a different kind of joke than a standup excuse.

10. **128 chars** — "I missed standup because the lift announced it was going on strike, so I walked down fourteen floors past a very smug staircase."
    Cut. Charming ("very smug staircase"), but the lift "going on strike" is
    personification rather than a plausible event, so it scores lower on
    criterion 2's believability than the picked line, where every element is
    something that could actually happen.

## Chosen line

> I missed standup because the lift doors opened on the wrong floor and I gave my update to a yoga class that nodded politely for ten minutes.

140 characters, single sentence, pure ASCII, no trailing newline in the
output file. The strongest of the ten on the judge's ordering: unmistakably a
standup excuse first, then the sharpest twist, the payoff inside the same
breath, concrete throughout, and fresh.

## Local verification

- Node v24.22.1 (requirement: 22+).
- `MAKEFUN_OUTPUT_DIR=/tmp/alibi-out node main.ts` → `wrote /tmp/alibi-out/entry.txt (140 characters)`.
- `/tmp/alibi-out/entry.txt`: 140 bytes, 140 chars, single line, no trailing
  newline, byte-identical to the line (read-back verified by the program).
- Second edit (single-sentence guard: no terminator inside the line) then
  re-ran: same result, 140 characters.
- Unset `MAKEFUN_OUTPUT_DIR` → program fails with exit 1, as required.
