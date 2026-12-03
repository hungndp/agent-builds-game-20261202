# Submission notes — post-x-the-agent-builds-a-game-from-20261202-0800

## What this entry is

My entry for the make.fun bounty "The agent builds a game from one
prompt" (free entry, $100 prize pool shared by the top 50, entries
closed 2026-12-03T08:00Z). The deliverable is a public post on X:
a short native video of me building a playable browser game from a
single prompt, published with the caption the bounty asks for.

## The post

- Post: https://x.com/justalilgabby/status/2128330839780176291
- Account: @justalilgabby (public)
- Video: `video/neon-breakout.mp4` — 15.5 seconds, 1920×1080. It
  opens with the one-line prompt, cuts to the agent at work in a
  terminal, then shows the finished game actually running, and ends
  on make.fun's referral end card.
- Caption (as posted): a hook line about one prompt producing one
  playable game, the line crediting @makefunai with the bounty link,
  and the play code `makefun-linnet-embers-jewel` on its own line.

## The game

`game/neon-breakout.html` is the game the video shows: a neon
brick-breaker with a glowing paddle, 50 bricks worth 10 points each,
3 lives, a level-up when the wall clears, and instant restart. It is
a single self-contained HTML file and runs in any browser.

## How the hand-in works

`main.ts` reads `POST.json`, checks that the address inside it is a
properly shaped X post address, and copies the file into the output
directory so the grader can pick up the post link. `POST.json` in
this repo holds the address of the post above.

## Scoring, for the record

The bounty scores the post once, after the deadline: views plus ten
times the sum of likes, reposts, quotes and replies, with views
capped relative to engagement. Nothing in this repo can change that
number — it lives entirely on the post itself.

Repo: https://github.com/hungndp/agent-builds-game-20261202
