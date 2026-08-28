import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import JavaScriptObfuscator from "javascript-obfuscator";

const projectRoot = process.cwd();
const clientRoot = path.join(projectRoot, "dist", "client");
const chunksRoot = path.join(clientRoot, "_next", "static", "chunks");

// These chunks contain third-party runtimes or framework glue. Obfuscating them
// adds weight and risk without protecting project-specific implementation.
const vendorPrefixes = [
  "framework-",
  "rolldown-runtime-",
  "image-",
  "layout-segment-context-",
  "global-error-",
  "error-",
  "index-",
];

const crawlerFiles = [
  "robots.txt",
  "sitemap.xml",
  "llms.txt",
  "d07d11f64e9666c1.html",
  "yandex_d07d11f64e9666c1.html",
];

async function listJavaScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) return listJavaScriptFiles(absolutePath);
      return entry.isFile() && entry.name.endsWith(".js") ? [absolutePath] : [];
    }),
  );

  return files.flat();
}

async function assertCrawlerFilesRemainPublic() {
  await Promise.all(
    crawlerFiles.map(async (fileName) => {
      const filePath = path.join(clientRoot, fileName);
      const fileStat = await stat(filePath);
      if (!fileStat.isFile() || fileStat.size === 0) {
        throw new Error(`Crawler file is missing or empty: ${fileName}`);
      }
    }),
  );
}

await assertCrawlerFilesRemainPublic();

const javascriptFiles = await listJavaScriptFiles(chunksRoot);
const projectChunks = javascriptFiles.filter((filePath) => {
  const fileName = path.basename(filePath);
  return !vendorPrefixes.some((prefix) => fileName.startsWith(prefix));
});

if (projectChunks.length === 0) {
  throw new Error("No project-specific client chunks were found to protect.");
}

let originalBytes = 0;
let protectedBytes = 0;

for (const filePath of projectChunks) {
  const source = await readFile(filePath, "utf8");
  const result = JavaScriptObfuscator.obfuscate(source, {
    compact: true,
    controlFlowFlattening: false,
    deadCodeInjection: false,
    debugProtection: false,
    disableConsoleOutput: true,
    identifierNamesGenerator: "hexadecimal",
    identifiersPrefix: "_ac",
    numbersToExpressions: true,
    renameGlobals: false,
    selfDefending: false,
    simplify: true,
    splitStrings: false,
    stringArray: true,
    stringArrayCallsTransform: false,
    stringArrayEncoding: [],
    stringArrayIndexShift: true,
    stringArrayRotate: true,
    stringArrayShuffle: true,
    stringArrayThreshold: 0.7,
    target: "browser",
    transformObjectKeys: false,
    unicodeEscapeSequence: false,
  });
  const protectedSource = result.getObfuscatedCode();

  originalBytes += Buffer.byteLength(source);
  protectedBytes += Buffer.byteLength(protectedSource);
  await writeFile(filePath, protectedSource, "utf8");
}

await assertCrawlerFilesRemainPublic();

console.log(
  `Protected ${projectChunks.length} client chunks (${originalBytes} -> ${protectedBytes} bytes).`,
);
console.log("SSR, metadata, JSON-LD and crawler files were not modified.");
