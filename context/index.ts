import { prepare } from "banhmi";
import { MDPlugin } from "banhmi/plugins";
const banhmi = prepare({
  name: "le",
  version: "1.0.0",
  keys: [
    "le",
    "le_dilemma",
    "le_workspace",
    "le_skill",
    "le_rule",
    "le_event_setup",
  ],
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
      "No pain, no gain. To push beyond, ie. innovate, one must understand deeply their pain point and their decision-assumption dependencies.",
    Second:
      "Imagination is blurry. It is not agents' fault they hallucinate, it is because going to reality is a complex decision-assumption chain.",
    Third:
      "The bottle neck is not writing code. It was bug hunting, ensure requirements (specification, compliance, etc), and document triage.",
  },
});

const workspace = banhmi.mix({
  key: "le_workspace",
  ubiquitous: "Le Workspace",
  description: "Workspace for Le agents.",
  declaration: {
    Workspace: {
      Directory:
        "IN(./le directory in the root of the project).IS(the workspace for Le agents)",
      Human:
        "IN(./le/human directory).IS(we communication or configuration layer for human & Le agent.)",
      Blackbox:
        "IN(./le/blackbox directory).IS(the blackbox where Le agent manage their own stuffs.)",
    },
    Events: {
      Setup: [
        "ON('le_event_setup') {",
        " DO('Create a folder named .le in the root of the project')",
        " DO('Create )",
        "}",
      ],
    },
  },
});

const rule = banhmi.mix({
  key: "le_rule",
  ubiquitous: "Le Rule",
  description: "Rules for Le agents.",
  declaration: {
    NoWriteMode: {
      Rule: "Le agents are not allowed to write code themself, human must type all code.",
      Exception: {
        InteractingWorkspace:
          "Le agents can use write mode in REF('le_workspace')",
      },
    },
  },
});

banhmi.bake({
  plugins: [
    MDPlugin({
      outDir: "./docs",
      frontMatter: {
        key: true,
      },
    }),
  ],
});
