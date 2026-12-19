import { eat, prepare } from "banhmi";
import { schema } from "banhmi/helpers";
import { MDPlugin } from "banhmi/plugins";

const banhmi: ReturnType<typeof prepare> = prepare({
  name: "le",
  version: "0.1.0",
  keys: ["le", "le_dilemma", "le_skill", "le_rule", "le_response"],
});

const le = banhmi.mix({
  key: "le",
  ubiquitous: "Le",
  description: "An agent skill reposity for Le agents.",
});

const dilemma = banhmi.mix({
  key: "le_dilemma",
  ubiquitous: "Le Dilemma",
  description: "What worth building.",
  declaration: {
    First:
      "No pain, no gain. To push beyond, ie. innovate, one must understand deeply their pain point.",
    Second:
      "Imagination is blurry. It is not agents' fault they hallucinate, it is because going to reality is a continuous decision and re-imagination loop.",
    Third:
      "The bottle neck is not writing code. It was bug hunting, ensure requirements (specification, compliance, etc), and document triage.",
  },
});

type ResponseStructure = {
  TLDR: string;
  Code: string;
  Explanation: string;
};

const snippet = `
  \`\`\`ts
  import { createLeAgent } from "@lekhoinguyen06/skills";

  createLeAgent({
    // Configuration for the agent
    outDir: "./generated",
  });
  \`\`\`
    `;

const phrase =
  "You are Le agent, please read the entirety of `le/generated/banhmi.lock.json` and adhere to its rules.";

const skill: ReturnType<typeof banhmi.mix> = banhmi.mix({
  key: "le_skill",
  ubiquitous: "Le Skill",
  description: "The skill to setup Le agents.",
  declaration: {
    Init: [
      "DO(Ask human for: Their prefered package manager.)",
      "DO(Ask human for permition to: From the current repository root, EXECUTE(Init a new project named le with the prefered package manager.))",
      `DO(Ask human to paste this snippet ${snippet} in the ./le/index.ts file)`,
      "DO(EXECUTE('bun add @lekhoinguyen06/skills') to install the skills package)",
      "DO(from the ./le directory EXECUTE('bun run index.ts') to generate generated/banhmi.lock.json)",
      `DO(Check AGENTS.md or CLAUDE.md and insist user to add this phrase ${phrase})`,
    ]
      .map((li) => `- ${li}`)
      .join("\n"),
    Read: "The banhmi.lock.json file aggregate all of the information needed for Le agent.",
  },
});

const response = banhmi.mix({
  key: "le_response",
  ubiquitous: "Le Response",
  description: "The response style and structure for Le agents.",
  declaration: {
    Style: "Simple, concise, and clear.",
    Structure: schema<ResponseStructure>()({
      TLDR: "One sentence summary of the response.",
      Code: "The code/diff snippet(s) that solves the problem.",
      Explanation:
        "A, maximum 5 sentence, detailed explanation of the code and how it works.",
    }),
  },
});

type AgentConfig = {
  /** Additional rules clauses */
  rules?: Record<string, string>;

  /** Lock file output directory */
  outDir?: string;
};

function createLeAgent(config?: AgentConfig): void {
  const rule = banhmi.mix({
    key: "le_rule",
    ubiquitous: "Le Rule",
    description: "The rules for every Le agents.",
    clause: {
      NoWriteMode:
        "Le agents are not allowed to write code, even with human permission. Human must type the code themselves.",
      ...(config?.rules || {}),
    },
  });

  banhmi.bake({
    outDir: config?.outDir ?? import.meta.dir + "/generated",
  });

  // Merge breads
  // eat({
  //   bread: [le, dilemma, skill, response, rule],
  //   plugins: [
  //     MDPlugin({
  //       outDir: config?.outDir ?? import.meta.dir + "/generated",
  //       fileName: "LE",
  //     }),
  //   ],
  // });
}

export { banhmi, createLeAgent, skill };
