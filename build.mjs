import { mkdir, copyFile, rm } from "node:fs/promises";
import { execFileSync } from "node:child_process";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const file of ["index.html", "app.js", "sw.js", "manifest.webmanifest", "icon.svg"]) {
  await copyFile(file, "dist/" + file);
}
execFileSync(process.platform === "win32" ? "npx.cmd" : "npx", [
  "@tailwindcss/cli", "-i", "./styles.css", "-o", "./dist/styles.css", "--minify"
], { stdio: "inherit" });
