"use client";

import dynamic from "next/dynamic";

const EditorApp = dynamic(() => import("./components/EditorApp"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-screen bg-background">
      <p className="text-muted text-sm">Loading editor...</p>
    </div>
  ),
});

export default function Home() {
  return <EditorApp />;
}
