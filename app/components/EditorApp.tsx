"use client";

import { useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import TextEditor from "./TextEditor";
import { getLastUsedFolder, writeFile, setLastOpenedFile } from "@/app/lib/filesystem";

export default function EditorApp() {
  const [editorContent, setEditorContent] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [isModified, setIsModified] = useState(false);
  const [editorKey, setEditorKey] = useState(0);
  const [dirHandle, setDirHandle] = useState<FileSystemDirectoryHandle | null>(null);

  const ensureDirHandle = useCallback(async () => {
    if (dirHandle) return dirHandle;
    const handle = await getLastUsedFolder();
    if (handle) {
      setDirHandle(handle);
      return handle;
    }
    return null;
  }, [dirHandle]);

  const handleFileOpen = useCallback((content: string, name: string) => {
    setEditorContent(content);
    setFileName(name);
    setIsModified(false);
    setEditorKey((k) => k + 1);
  }, []);

  const handleSave = useCallback(
    async (html: string) => {
      const handle = await ensureDirHandle();
      console.log("handle to save ",handle);
      
      if (!handle || !fileName) {
        window.alert("Please select a folder first from the sidebar.");
        return;
      }
      try {
        const fileHandle = await handle.getFileHandle(fileName, { create: true });
        await writeFile(fileHandle, html);
        setIsModified(false);
        await setLastOpenedFile(fileName);
      } catch (err) {
        console.error("Save failed:", err);
        window.alert("Failed to save file. Check console for details.");
      }
    },
    [fileName, ensureDirHandle]
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar
        onFileOpen={handleFileOpen}
        currentFile={fileName}
        isModified={isModified}
      />
      <main className="flex-1 flex flex-col p-4 min-w-0 overflow-hidden">
        <TextEditor
          key={editorKey}
          initialContent={editorContent}
          onSave={handleSave}
          fileName={fileName}
          onModifiedChange={setIsModified}
        />
      </main>
    </div>
  );
}
