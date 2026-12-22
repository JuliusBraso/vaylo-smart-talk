import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DeWebPreview } from "./DeWebPreview";
import { deWebPreviewDecision, readDeWebPreviewEnv } from "./de-web-preview-gate";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Birello",
  robots: { index: false, follow: false },
};

export default function DeWebPreviewPage() {
  if (deWebPreviewDecision(readDeWebPreviewEnv()) !== "allow") notFound();
  return (
    <Suspense fallback={null}>
      <DeWebPreview />
    </Suspense>
  );
}
