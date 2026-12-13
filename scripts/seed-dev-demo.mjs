import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

const expectedDeployment = "dev:enchanted-giraffe-753";
const envPath = resolve(process.cwd(), ".env.local");
let envContents;

try {
  envContents = readFileSync(envPath, "utf8");
} catch {
  console.error("Refusing to seed: .env.local is missing; the dev deployment cannot be verified.");
  process.exit(1);
}

const configuredDeployment = envContents.match(/^CONVEX_DEPLOYMENT\s*=\s*([^\r\n#]+)/m)?.[1]?.trim();
if (configuredDeployment !== expectedDeployment) {
  console.error(`Refusing to seed: expected ${expectedDeployment} in .env.local.`);
  process.exit(1);
}

const cli = process.platform === "win32" ? "npx.cmd" : "npx";
const result = spawnSync(cli, ["convex", "run", "seed:seedDemoData", "{}", "--push", "--deployment", "enchanted-giraffe-753"], {
  stdio: "inherit",
  shell: process.platform === "win32",
});

if (result.error) {
  console.error(`Could not run the Convex dev seed: ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status ?? 1);