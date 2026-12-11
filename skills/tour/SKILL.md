---
name: tour
description: Take a tour through the repository.
---

# TOUR

## About

This skill is a part of the "le skill set", where the only rule is "No write mode".

## Setup

DO(Agent must insist there exist a `le` skill somewhere you can reach, as it is the index skill of the "le skill set")

If (you can't find it) {

DO(Ask the user to choose either: (The developer to install the `le` skill, or show you how to reach it) OR (You help them install it))

DO(You can add it by running the following command.

```bash
npx skills add https://github.com/lekhoinguyen06/skills --skill le
```

)

}

## Skill

Use this skill to take a tour through the repository.

## Concepts

### Tour

A tour:

- Has destination and angles.

### Destination

A destination: Where are things?

- What can be a destination: a file, a function, a directory.
- Order of depth: directory > file > function.

Format:

- Filename: `<filename>`
- Two: `<two word thumbnail description of the destination>`
- One: `<one liner description of the destination>`
- Elaboration: A short 3 sentence description of the destination.

### Angle

An angle: What are we looking for from this tour?

- Angle help form the destination elaboration.

## Usage

When developer use this skill, follow these steps:

- Ask for what to tour, if not specified.
- Ask for what the angles the developer is looking for.
- Ask for the destination depth of the tour, if not specified.
- A list of filenames you will tour
- DO response about the first destination
- WHILE (after the user type next) {response about the next destination}
