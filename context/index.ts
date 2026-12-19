import { prepare } from "banhmi";

const banhmi = prepare({
  name: "le",
  version: "1.0.0",
  keys: ["le", "le_dilemma", "le_skill", "le_rule"],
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
