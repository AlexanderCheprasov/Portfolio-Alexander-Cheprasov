import { spawn } from "node:child_process";
import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const projectRoot = process.cwd();
const sourceRoot = path.resolve(projectRoot, "dist", "client");
const outputRoot = path.resolve(projectRoot, "reg-ru-upload");
const port = 43917;
const origin = `http://127.0.0.1:${port}`;

const pages = [
  ["/", "index.html"],
  ["/itmode", "itmode/index.html"],
  ["/million38", "million38/index.html"],
  ["/projects/lifekpi", "projects/lifekpi/index.html"],
  ["/sql-platform", "sql-platform/index.html"],
  ["/questions", "questions/index.html"],
];

function assertOutputPathIsSafe() {
  const relative = path.relative(projectRoot, outputRoot);
  if (!relative || relative.startsWith("..") || path.isAbsolute(relative)) {
    throw new Error("Refusing to replace an export directory outside the project.");
  }
}

async function waitForServer(serverProcess) {
  const deadline = Date.now() + 30_000;

  while (Date.now() < deadline) {
    if (serverProcess.exitCode !== null) {
      throw new Error(`Production server exited with code ${serverProcess.exitCode}.`);
    }

    try {
      const response = await fetch(origin, { redirect: "manual" });
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error("Timed out while waiting for the production server.");
}

async function saveHtml(route, destination, expectedStatus = 200) {
  const response = await fetch(`${origin}${route}`);
  if (response.status !== expectedStatus) {
    throw new Error(`${route} returned ${response.status}; expected ${expectedStatus}.`);
  }

  const html = await response.text();
  if (!html.includes("<!DOCTYPE html>") || !html.includes("<title>")) {
    throw new Error(`${route} did not return a complete HTML document.`);
  }

  const destinationPath = path.join(outputRoot, destination);
  await mkdir(path.dirname(destinationPath), { recursive: true });
  await writeFile(destinationPath, html, "utf8");
}

assertOutputPathIsSafe();

const serverLogs = [];
const serverProcess = spawn(
  process.execPath,
  [path.join(projectRoot, "node_modules", "vinext", "dist", "cli.js"), "start", "--port", String(port), "--hostname", "127.0.0.1"],
  {
    cwd: projectRoot,
    env: { ...process.env, WRANGLER_LOG_PATH: ".wrangler/wrangler.log" },
    stdio: ["ignore", "pipe", "pipe"],
  },
);

serverProcess.stdout.on("data", (chunk) => serverLogs.push(chunk.toString()));
serverProcess.stderr.on("data", (chunk) => serverLogs.push(chunk.toString()));

try {
  await waitForServer(serverProcess);
  await rm(outputRoot, { recursive: true, force: true });
  await cp(sourceRoot, outputRoot, { recursive: true });

  for (const [route, destination] of pages) {
    await saveHtml(route, destination);
  }

  await saveHtml("/__reg_ru_static_404__", "404.html", 404);

  const htaccess = [
    "DirectoryIndex index.html",
    "Options -Indexes",
    "ErrorDocument 404 /404.html",
    "AddType text/plain .txt",
    "AddType application/xml .xml",
    "AddCharset UTF-8 .html .txt .xml",
    "",
  ].join("\n");
  await writeFile(path.join(outputRoot, ".htaccess"), htaccess, "utf8");

  console.log(`REG.RU static export created: ${outputRoot}`);
  console.log(`Exported ${pages.length} pages plus the custom 404 page.`);
} catch (error) {
  if (serverLogs.length > 0) process.stderr.write(serverLogs.join(""));
  throw error;
} finally {
  serverProcess.kill("SIGTERM");
}
