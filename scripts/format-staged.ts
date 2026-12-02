import { extname } from "node:path";

const stagedFiles = process.argv.slice(2);
const pythonFiles: string[] = [];
const markdownFiles: string[] = [];
const tomlFiles: string[] = [];
const biomeFiles: string[] = [];

for (const file of stagedFiles) {
  switch (extname(file).toLowerCase()) {
    case ".py":
    case ".pyi":
      pythonFiles.push(file);
      break;
    case ".md":
    case ".mdx":
      markdownFiles.push(file);
      break;
    case ".toml":
      tomlFiles.push(file);
      break;
    case ".json":
    case ".jsonc":
    case ".js":
    case ".jsx":
    case ".ts":
    case ".tsx":
    case ".css":
    case ".scss":
    case ".html":
    case ".svg":
    case ".graphql":
    case ".yaml":
    case ".yml":
      biomeFiles.push(file);
      break;
  }
}

async function run(args: string[]): Promise<void> {
  const child = Bun.spawn(args, { stdout: "inherit", stderr: "inherit" });
  const exitCode = await child.exited;
  if (exitCode !== 0) process.exit(exitCode);
}

if (pythonFiles.length > 0) {
  await run([
    "mise",
    "exec",
    "--",
    "uv",
    "run",
    "--locked",
    "--no-default-groups",
    "--group",
    "dev",
    "ruff",
    "check",
    "--fix",
    "--",
    ...pythonFiles,
  ]);
  await run([
    "mise",
    "exec",
    "--",
    "uv",
    "run",
    "--locked",
    "--no-default-groups",
    "--group",
    "dev",
    "ruff",
    "format",
    "--",
    ...pythonFiles,
  ]);
}

if (markdownFiles.length > 0) {
  await run(["mise", "exec", "--", "rumdl", "fmt", ...markdownFiles]);
}

if (tomlFiles.length > 0) {
  await run(["mise", "exec", "--", "tombi", "format", ...tomlFiles]);
}

if (biomeFiles.length > 0) {
  await run([
    "mise",
    "exec",
    "--",
    "biome",
    "format",
    "--write",
    ...biomeFiles,
  ]);
}
