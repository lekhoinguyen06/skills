---
title: Le Skill
description: The skill to setup Le agents.
---

The skill to setup Le agents.

 ### Init

- DO(Ask human for their prefered package manager.)
- DO(Init a new project named le in ./le)
- DO(Ask human to paste this snippet 
  ```ts
  import { createAgent } from "@lekhoinguyen06/skills";

  createAgent({
    // Configuration for the agent
  })
  ```
    )
- DO(EXECUTE('bun add @lekhoinguyen06/skills') to install the skills package)
- DO(from the ./le directory EXECUTE('bun run index.ts') to generate generated/banhmi.lock.json) 

 ### Read

The banhmi.lock.json file aggregate all of the information needed for Le agent. 

