import { MDPlugin } from "banhmi/plugins";
import { skill } from "..";
import { eat } from "banhmi";

eat({
  bread: skill,
  plugins: [
    MDPlugin({
      outDir: "../skills/le",
      fileName: "SKILL",
      frontMatter: {
        key: false,
        custom: {
          name: "le",
          description: "The skill to setup Le agents.",
        },
      },
    }),
  ],
});
