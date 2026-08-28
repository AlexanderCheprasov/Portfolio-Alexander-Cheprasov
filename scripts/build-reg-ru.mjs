import { spawn } from "node:child_process";
import path from "node:path";

const projectRoot = process.cwd();
const environment = {
  ...process.env,
  REG_RU_STATIC_EXPORT: "1",
  WRANGLER_LOG_PATH: ".wrangler/wrangler.log",
};

function run(commandArguments) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, commandArguments, {
      cwd: projectRoot,
      env: environment,
      stdio: "inherit",
    });

    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${commandArguments.join(" ")} exited with code ${code}.`));
    });
  });
}

await run([path.join(projectRoot, "node_modules", "vinext", "dist", "cli.js"), "build"]);
await run([path.join(projectRoot, "scripts", "obfuscate-client.mjs")]);
await run([path.join(projectRoot, "scripts", "export-reg-ru.mjs")]);
