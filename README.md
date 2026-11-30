[![make.fun · u-carbon-forge-the-monday-morning-commit-message-e1c0ff59](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![rank](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/oy-builds/monday-commit-message-01/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)
[![reward](https://make.fun/badge/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59/oy-builds/monday-commit-message-01/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-monday-morning-commit-message-e1c0ff59?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-monday-morning-commit-message-e1c0ff59)

# monday-commit-message-01

The Monday Morning Commit Message — a make.fun entry.

`main.ts` (Node 22, stdlib only) writes a single sentence, in the voice of a
git commit message, explaining why production broke on Monday morning, to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It validates
the gate first — 1–200 characters, a single line, not only whitespace — then
reads the file back and verifies the output is byte-identical before printing
the line and its character count.

Run it:

```sh
node main.ts
```

Entry (the line the program writes):

> fix: prod broke Monday morning because Friday's deploy only just finished

The joke: the deploy everyone blamed Friday for never actually shipped on
Friday — it took the whole weekend to arrive, so Monday morning is when it
finally broke production. A sharp reversal of the oldest excuse in the book
("don't deploy on Friday"), and exactly the kind of thing an engineer types
in a panic at 9am on a Monday.
