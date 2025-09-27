import * as esbuild from "esbuild";
import { resolve } from "path";
import { sassPlugin } from "esbuild-sass-plugin";

const projectRoot = resolve(import.meta.dirname, "..");

export const buildConfig = {
  entryPoints: [
    resolve(projectRoot, "src/index.ts"),
    resolve(projectRoot, "src/about.ts"),
  ],
  bundle: true,
  outdir: resolve(projectRoot, "dist"),
  loader: { ".html": "text", ".png": "file" },
  logLevel: "info",
  sourcemap: true,
  plugins: [sassPlugin()],
  minify: true,
  splitting: true,
  format: "esm",
};

export { projectRoot };

await esbuild.build(buildConfig);
