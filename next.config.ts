import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  devIndicators: false,
};

/**
 * The port this dev server was started on.
 *
 * Next sets PORT on the server process, but only once it has parsed its own
 * flags, so the argv forms are read as a fallback rather than trusted to be
 * redundant.
 */
function devPort(): string {
  if (process.env.PORT) return process.env.PORT;

  const argv = process.argv;
  for (const flag of ["--port", "-p"]) {
    const at = argv.indexOf(flag);
    if (at !== -1 && argv[at + 1]) return argv[at + 1];
  }
  const inline = argv.find((a) => a.startsWith("--port="));
  if (inline) return inline.slice("--port=".length);

  return "3000";
}

export default (phase: string): NextConfig => ({
  ...nextConfig,
  /**
   * Three build directories that must never collide:
   *
   *  - production builds get `.next`, so a build cannot replace the bundles
   *    a running dev server is serving
   *  - each dev server gets its own `.next-dev-<port>`, because two dev
   *    servers sharing one directory overwrite each other's route manifests.
   *    The visible symptom is routes that 404 or chunks that fail to load
   *    while the rest of the app still works, which reads like broken code
   *    rather than two processes fighting.
   */
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? `.next-dev-${devPort()}` : ".next",
});
