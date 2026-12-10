import fs from "fs";
import path from "path";

const root = process.cwd();
const outDir = path.join(root, "dist");

fs.rmSync(outDir, { recursive: true, force: true });
fs.cpSync(path.join(root, "frontend", "dist"), outDir, { recursive: true });
fs.cpSync(path.join(root, "dashboard", "dist"), path.join(outDir, "admin"), {
  recursive: true,
});

console.log("Unified dist/ ready (frontend at / and dashboard at /admin)");
