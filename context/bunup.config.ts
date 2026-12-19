import { defineConfig } from "bunup";

export default defineConfig({
  entry: "index.ts",
  format: ["esm", "cjs"],
  dts: true,
});
