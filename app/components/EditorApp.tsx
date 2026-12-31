"use client";

import { useState, useCallback } from "react";
import Sidebar from "./Sidebar";
import TextEditor from "./TextEditor";
import { getLastUsedFolder, writeFile, setLastOpenedFile, ensureFolderPermission, getErrorMessage } from "@/app/lib/filesystem";

export default function EditorApp() {
  const [editorContent, setEditorContent] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [isModified, setIsModified] = useState(false);
  const [editorKey, setEditorKey] = useState(0);
  const [dirHandle, setDirHandle] = useState<FileSystemDirectoryHandle | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const ensureDirHandle = useCallback(async () => {
    if (dirHandle) return dirHandle;
    try {
      const handle = await getLastUsedFolder();
      if (handle) {
        setDirHandle(handle);
        return handle;
      }
      return null;
    } catch (err) {
      console.error("Failed to load folder handle:", err);
      return null;
    }
  }, [dirHandle]);

  const handleFileOpen = useCallback((content: string, name: string) => {
    setEditorContent(content);
    setFileName(name);
    setIsModified(false);
    setEditorKey((k) => k + 1);
  }, []);

  const handleSave = useCallback(
    async (html: string) => {
      if (isSaving) return;
      setIsSaving(true);
      try {
        const handle = await ensureDirHandle();
        if (!handle || !fileName) {
          window.alert("Please select a folder first from the sidebar.");
          return;
        }
        const allowed = await ensureFolderPermission(handle);
        if (!allowed) {
          window.alert("Folder permission is required to save files.");
          return;
        }
        const fileHandle = await handle.getFileHandle(fileName, { create: true });
        await writeFile(fileHandle, html);
        setIsModified(false);
        await setLastOpenedFile(fileName);
      } catch (err) {
        console.error("Save failed:", err);
        window.alert(getErrorMessage(err, "Failed to save file."));
      } finally {
        setIsSaving(false);
      }
    },
    [fileName, ensureDirHandle, isSaving]
  );

  return (
    <div className="flex h-[100dvh] overflow-hidden bg-background">
      <Sidebar
        onFileOpen={handleFileOpen}
        currentFile={fileName}
        isModified={isModified}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="flex-1 flex flex-col p-2 md:p-4 min-w-0 overflow-hidden">
        <TextEditor
          key={editorKey}
          initialContent={editorContent}
          onSave={handleSave}
          fileName={fileName}
          isModified={isModified}
          onModifiedChange={setIsModified}
          onMenuClick={() => setSidebarOpen((open) => !open)}
        />
      </main>
    </div>
  );
}
