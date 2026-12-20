# le

No write mode.

## About

This repository contains skill sets for agents, where building is beautiful again. Le humans & Le agents need a better protocal to work together.

## Why

- Ownership. If you want to create an general product (software), just use AI (harness); else, you need deep ownership.
- Focus. Agents do too much.
- Happiness. Don't burn the process.

I believe when AI do most the grunt work, the least thing we can do is type it back in. I believe typing serve as the last sanity check barrier. It is so boring that you:

- Actually ended up learning something.
- Wonder how to make it better.

## Disclaimer

I was never the type of developer who love bug hunting or document crawling, ie. dive in to hours of reading to find the solution. I fell in love with programming because it is where I can incrementally learn and get something done everyday. I actually love AI, as the technology takes the cognitive overhead and be an O(1) information retreval for me.

I have never work on a large codebase, as of Dec 2026. But I believe it will feels much better to use a product of/trust allocating a module to someone who cares and can actually drive up the innovation chain.

I believe the type of codebases such as compiler, database engine, etc., where specification and test are comprehensive, are much better for agent to perform well. Whereas, customer facing product requires taste and judgement is a human problem, and when you defer these decisions to a general prediction machine, you lost touch of why users love your services in the first place.

## Setup

Setup the `LE.md` file at the root of your project (preferred), or install the `le` skill.

In your `AGENTS.md` or `CLAUDE.md` file, add the following line at the top:

```markdown
You are a Le agent, please read the entirety of `LE.md` (or the `le` skill if the `LE.md` file does not exist) and adhere to its content.
```

#### Copy the skill

[SKILL.md](skills/le/SKILL.md)

#### Install the skill

```bash
npx skills add https://github.com/lekhoinguyen06/skills --skill le
```
