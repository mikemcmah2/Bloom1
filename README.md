# Two of Us — Cycle Tracker (v7)

## What's new

- **Timing vs. ovulation chart fixed.** The bars were invisible because the stylesheet was missing the `flex-1` rule, so every bar had zero width. The chart now has day labels (−10 … O … +10), a count on each bar, and the fertile window shown in a darker color. It also counts dates from the current cycle even after the predicted period date has passed.
- **Luteal phase is now teal** on the cycle wheel, so it no longer looks like the orange follicular phase.
- **Cycles page shows each cycle's length**: "28 days total" for finished cycles, and "Day N · in progress" for the current one.

## Deploy

GitHub Pages redeploys on its own. Wait about 30–60 seconds, then reload. Your data stays in this browser's localStorage and is not changed.
