import { existsSync, cpSync, readdirSync, unlinkSync } from "node:fs";
// Keep the root export deployable on branch-based GitHub Pages.
if (existsSync("assets"))
  for (const name of readdirSync("assets", { withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)) {
    if (/^(index|main|geist-[a-z-]+)-[\w-]{8}\.(css|js|woff2)$/.test(name))
      unlinkSync("assets/" + name);
  }
cpSync("dist", ".", { recursive: true });
