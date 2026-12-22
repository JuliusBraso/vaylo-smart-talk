export type DeWebPreviewEnv = Readonly<{
  NODE_ENV?: string;
  BIRELLO_DE_WEB_PREVIEW?: string;
}>;

export type DeWebPreviewDecision = "allow" | "deny";

// Development and an explicit server opt-in are both required.
// A production runtime stays closed even when the opt-in is present.
export function deWebPreviewDecision(env: DeWebPreviewEnv): DeWebPreviewDecision {
  if (env.NODE_ENV !== "development") return "deny";
  if (env.BIRELLO_DE_WEB_PREVIEW !== "1") return "deny";
  return "allow";
}

export function readDeWebPreviewEnv(env: NodeJS.ProcessEnv = process.env): DeWebPreviewEnv {
  return {
    NODE_ENV: env["NODE_ENV"],
    BIRELLO_DE_WEB_PREVIEW: env["BIRELLO_DE_WEB_PREVIEW"],
  };
}
