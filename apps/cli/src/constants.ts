import path from "node:path";
import { fileURLToPath } from "node:url";

import { VOID_DEFAULT_ADDONS, VOID_FIXED_OPTIONS } from "@better-t-stack/types";

import type { Frontend } from "./types";
import { getUserPkgManager } from "./utils/get-package-manager";

// Re-export from template-generator (single source of truth)
export {
  dependencyVersionMap,
  type AvailableDependencies,
} from "@better-t-stack/template-generator";

const __filename = fileURLToPath(import.meta.url);
const distPath = path.dirname(__filename);
export const PKG_ROOT = path.join(distPath, "../");

export const DEFAULT_CONFIG_BASE = {
  projectName: "my-better-t-app",
  relativePath: "my-better-t-app",
  frontend: ["tanstack-router"],
  database: "sqlite",
  orm: "drizzle",
  auth: "better-auth",
  payments: "none",
  addons: ["turborepo"],
  examples: [],
  git: true,
  install: true,
  dbSetup: "none",
  backend: "hono",
  runtime: "bun",
  api: "trpc",
  webDeploy: "none",
  serverDeploy: "none",
} as const;

export function getDefaultConfig() {
  return {
    ...DEFAULT_CONFIG_BASE,
    projectDir: path.resolve(process.cwd(), DEFAULT_CONFIG_BASE.projectName),
    packageManager: getUserPkgManager(),
    frontend: [...DEFAULT_CONFIG_BASE.frontend],
    addons: [...DEFAULT_CONFIG_BASE.addons],
    examples: [...DEFAULT_CONFIG_BASE.examples],
  };
}

export const DEFAULT_CONFIG = getDefaultConfig();

// Void fixes most of the stack and runs on Vite+, so its defaults replace the generic ones.
export function getDefaultConfigFor(frontend?: readonly Frontend[]) {
  const defaults = getDefaultConfig();
  if (!frontend?.includes("void")) return defaults;
  return { ...defaults, ...VOID_FIXED_OPTIONS, addons: [...VOID_DEFAULT_ADDONS], examples: [] };
}

export { desktopWebFrontends } from "@better-t-stack/types";

export { ADDON_COMPATIBILITY } from "@better-t-stack/types";
