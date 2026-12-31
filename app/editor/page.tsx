"use client";

import dynamic from "next/dynamic";

const EditorApp = dynamic(() => import("../components/EditorApp"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-[100dvh] bg-background">
      <p className="text-muted text-sm">Loading editor...</p>
    </div>
  ),
});

export default function EditorPage() {
  return <EditorApp />;
}
