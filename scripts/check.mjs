// The kit's build: nothing to compile, so it checks the folder is a complete kit.
import { existsSync, readFileSync } from "node:fs";

const problems = [];
const need = (cond, message) => {
  if (!cond) problems.push(message);
};

for (const file of ["README.md", "index.html", "pluggie.yaml", ".env.example", "package.json"]) {
  need(existsSync(file), `missing ${file}`);
}
if (problems.length === 0) {
  const env = readFileSync(".env.example", "utf8");
  for (const key of ["PLUGGIE_URL", "PLUGGIE_ENVIRONMENT", "PLUGGIE_PUBLISHABLE_KEY"]) {
    need(new RegExp(`^${key}=`, "m").test(env), `.env.example has no ${key}`);
  }
  const yaml = readFileSync("pluggie.yaml", "utf8");
  need(/^\s+todos:/m.test(yaml), "pluggie.yaml has no todos collection");
  need(!/publicWrite:\s*true/.test(yaml), "pluggie.yaml must not set publicWrite");
  need(!readFileSync("index.html", "utf8").includes("{{"), "index.html still has a placeholder");
}
if (problems.length > 0) {
  console.error(problems.map((p) => `kit check: ${p}`).join("\n"));
  process.exit(1);
}
console.log("kit check: ok");
