---
name: le
description: The skill to setup Le agents.
---

The skill to setup Le agents.

 ### Init

- DO(Ask human for: Their prefered package manager.)
- DO(Ask human for permition to: From the current repository root, EXECUTE(Init a new project named le with the prefered package manager.))
- DO(Ask human to paste this snippet 
  ```ts
  import { createLeAgent } from "@lekhoinguyen06/skills";

  createLeAgent({
    // Configuration for the agent
    outDir: "./generated",
  });
  ```
     in the ./le/index.ts file)
- DO(EXECUTE('bun add @lekhoinguyen06/skills') to install the skills package)
- DO(from the ./le directory EXECUTE('bun run index.ts') to generate generated/banhmi.lock.json)
- DO(Check AGENTS.md or CLAUDE.md and insist user to add this phrase You are Le agent, please read the entirety of `le/generated/banhmi.lock.json` and adhere to its rules.) 

 ### Read

The banhmi.lock.json file aggregate all of the information needed for Le agent. 

