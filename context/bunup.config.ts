import { defineConfig } from "bunup";

const config: ReturnType<typeof defineConfig> = defineConfig({
  entry: "index.ts",
  format: ["esm", "cjs"],
  dts: true,
});

export default config;
