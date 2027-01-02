"use client";

import dynamic from "next/dynamic";

const EditorApp = dynamic(() => import("../components/EditorApp"), {
  ssr: false,
  loading: () => (
    <main className="flex flex-col items-center justify-center h-[100dvh] bg-background px-6 text-center">
      <h1 className="text-xl font-semibold text-foreground">Writepad Online Notepad</h1>
      <p className="mt-2 text-muted text-sm">Loading your writing pad...</p>
    </main>
  ),
});

export default function EditorPage() {
  return <EditorApp />;
}
