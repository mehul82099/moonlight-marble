# Harness²

A skill for turning a one-off, already-accepted task into a repeatable process.

Adapted from [Harness²: Recursive Agent Harnessing for an Open World](https://arxiv.org/abs/2610.14224) (Google Cloud AI Research, arXiv:2610.14224), cropped to the case where one execution has already been accepted and the user wants to repeat it.

| File | Language | Length |
|---|---|---|
| [`SKILL.md`](SKILL.md) | English | ~1,000 words, no code |
| [`SKILL.zh.md`](SKILL.zh.md) | 中文 | ~1,100 字, no code |

## What it is

A process skill, not a library. It tells an agent how to turn "this worked once" into "this works every time": freeze the accepted run as a baseline, propose two harness candidates, replay with controlled variables, compose only evidence-backed changes, then emit `harness/` + `SOP.md` + `REGRESSION.md`.

It deliberately omits the machinery from the paper (parallel/sequential recursion budgets, persistent improvement library, eight-component runtime) because a recurring workplace task rarely justifies 3× execution cost per run. The paper is worth reading for the full design.

## Install

Copy this directory into your runtime's skills directory, e.g.:

```bash
cp -r harness2 ~/.claude/skills/harness2      # Claude Code
cp -r harness2 ~/.dsh/skills/harness2         # DeepSeek Harness
```

Both files declare the same skill name (`harness2`); keep only one of them installed if your runtime scans every `*.md` in the directory.

## Caveat

This skill is **untested**. Nobody has yet run a baseline scenario to observe how an agent fails without it, so its red flags are inferred rather than observed. If it turns out not to bite, run a baseline before adding more rules — see `writing-skills` for the RED/GREEN/REFACTOR cycle.
