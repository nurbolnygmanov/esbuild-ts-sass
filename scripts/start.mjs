import * as esbuild from "esbuild";
import { buildConfig, projectRoot } from "./build.mjs";
import { resolve } from "path";

const ctx = await esbuild.context(buildConfig);

await ctx.watch();

await ctx.serve({
  servedir: resolve(projectRoot, "dist"),
  port: 3000,
});

console.log("Server running at http://localhost:3000");
