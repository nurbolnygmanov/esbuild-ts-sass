import * as esbuild from "esbuild";
import { resolve } from "path";
import { sassPlugin } from "esbuild-sass-plugin";
import type { BuildOptions } from "esbuild";

// Get the project root directory
const projectRoot = resolve(import.meta.dirname, "..");

// Build configuration with proper TypeScript typing
export const buildConfig: BuildOptions = {
  // Entry points: the main files that esbuild will start building from
  entryPoints: [
    resolve(projectRoot, "src/index.ts"),
    resolve(projectRoot, "src/about.ts"),
  ],
  // Bundle: combines all dependencies into a single output file per entry point
  bundle: true,
  // Output directory: where the built files will be placed
  outdir: resolve(projectRoot, "dist"),
  // Loaders: how to handle different file types during the build
  loader: { ".html": "text", ".png": "file" },
  // Log level: controls how much information is printed during the build
  logLevel: "info",
  // Source map: generates source maps for debugging in the browser
  sourcemap: true,
  // Plugins: additional functionality (SASS compilation in this case)
  plugins: [sassPlugin()],
  // Minify: compress the output to reduce file size
  minify: true,
  // Code splitting: automatically split code into chunks for better caching
  splitting: true,
  // Output format: ES modules format for modern browsers
  format: "esm",
};

export { projectRoot };

// Execute the build
async function build(): Promise<void> {
  try {
    await esbuild.build(buildConfig);
    console.log("Build completed successfully!");
  } catch (error) {
    console.error("Build failed:", error);
    process.exit(1);
  }
}

await build();
