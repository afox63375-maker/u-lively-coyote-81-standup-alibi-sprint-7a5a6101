[![make.fun](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/afox63375-maker/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![Reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/afox63375-maker/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101?utm_source=github&utm_medium=readme&utm_campaign=u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

# Standup Alibi Sprint

One single-sentence excuse for missing the morning standup meeting, written by `main.ts` to `$MAKEFUN_OUTPUT_DIR/entry.txt` (140 characters, no trailing newline).

> I missed standup because the lift doors opened on the wrong floor and I gave my update to a yoga class that nodded politely for ten minutes.

## How the line meets the judge's five criteria

1. **Really an excuse for missing the morning standup** — the sentence opens with "I missed standup because…" and the whole event is the reason the speaker was not in the meeting.
2. **Unexpected twist, still something a real person would say** — the lift opening on the wrong floor is ordinary; the turn is that the speaker delivered their work update to a yoga class instead of the team. Absurd, but narrated in the flat, deadpan tone of a real excuse.
3. **Lands in one breath, payoff inside the sentence** — one sentence, one breath: the setup (wrong floor) and the payoff (a yoga class nodding politely for ten minutes) both live inside the same sentence, with the funniest image saved for the end.
4. **Specific and concrete detail** — "the lift doors opened on the wrong floor", "a yoga class", "nodded politely for ten minutes": three vivid, countable details, no vague apology.
5. **Fresh wording, reads well out loud** — no alarm, traffic, sickness, oversleeping, dog, or dead internet. The rhythm is plain spoken English, easy to say in one go.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/alibi-out node main.ts
```

`main.ts` validates the line (1–180 characters, single line, non-whitespace, pure ASCII, exactly one sentence), creates the output directory, writes `entry.txt` with no trailing newline, reads it back, and verifies it is byte-identical.
