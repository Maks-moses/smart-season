import { execFileSync } from "node:child_process";
import { cpSync, existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const backendRoot = path.resolve(dirname, "..");
const tscPath = path.join(
  backendRoot,
  "node_modules",
  "typescript",
  "bin",
  "tsc"
);

execFileSync(process.execPath, [tscPath, "-p", "tsconfig.build.json"], {
  cwd: backendRoot,
  stdio: "inherit"
});

const generatedSourcePath = path.join(backendRoot, "generated");
const generatedDistPath = path.join(backendRoot, "dist", "generated");

if (existsSync(generatedSourcePath)) {
  rmSync(generatedDistPath, { recursive: true, force: true });
  cpSync(generatedSourcePath, generatedDistPath, { recursive: true });
}
