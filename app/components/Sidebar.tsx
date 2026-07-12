"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  selectFolder,
  getLastUsedFolder,
  listFiles,
  readFile,
  createFile,
  deleteFile,
  renameFile,
  setLastOpenedFile,
  getLastOpenedFile,
  clearStoredFolder,
  FileEntry,
  ensureFolderPermission,
} from "@/app/lib/filesystem";

interface SidebarProps {
  onFileOpen: (content: string, fileName: string) => void;
  currentFile: string | null;
  isModified: boolean;
}

export default function Sidebar({
  onFileOpen,
  currentFile,
  isModified,
}: SidebarProps) {
  const [dirHandle, setDirHandle] =
    useState<FileSystemDirectoryHandle | null>(null);
  const [folderName, setFolderName] = useState<string | null>(null);
  const [files, setFiles] = useState<FileEntry[]>([]);
  const [newFileName, setNewFileName] = useState("");
  const [renaming, setRenaming] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState("");
  const [showNewFileInput, setShowNewFileInput] = useState(false);

  const refreshFiles = useCallback(async (handle: FileSystemDirectoryHandle) => {
    const entries = await listFiles(handle);
    const allowed = ensureFolderPermission(handle)
    if(!allowed) alert("folder permission could not be auto discribed")
    setFiles(entries);
  }, []);

  const onFileOpenRef = useRef(onFileOpen);
  useEffect(() => {
    onFileOpenRef.current = onFileOpen;
  });

  useEffect(() => {
    async function init() {
      const handle = await getLastUsedFolder();
      console.log("last used folder ", handle);
      
      if (handle) {
        setDirHandle(handle);
        setFolderName(handle.name);
        await refreshFiles(handle);
        const lastFile = await getLastOpenedFile();
        if (lastFile) {
          try {
            const fileHandle = await handle.getFileHandle(lastFile);
            const content = await readFile(fileHandle as FileSystemFileHandle);
            onFileOpenRef.current(content, lastFile);
          } catch {
            await setLastOpenedFile(null);
          }
        }
      }
    }
    init();
  }, [refreshFiles]);

  const handleSelectFolder = async () => {
    const handle = await selectFolder();
    console.log(" select folder " , handle);
    
    if (handle) {
      setDirHandle(handle);
      setFolderName(handle.name);
      await refreshFiles(handle);
    }
  };

  const handleOpenFile = async (entry: FileEntry) => {
    if (isModified) {
      const proceed = window.confirm(
        "You have unsaved changes. Discard and open another file?"
      );
      if (!proceed) return;
    }
    const content = await readFile(entry.handle);
    await setLastOpenedFile(entry.name);
    onFileOpen(content, entry.name);
  };

  const handleCreateFile = async () => {
    if (!dirHandle || !newFileName.trim()) return;
    const allowed = await ensureFolderPermission(dirHandle);

    if (!allowed) {
      alert("Folder permission required");
      return;
    }
    const name = newFileName.trim();
    await createFile(dirHandle, name);
    const finalName = name.endsWith(".html") ? name : `${name}.html`;
    setNewFileName("");
    setShowNewFileInput(false);
    await refreshFiles(dirHandle);
    const fileHandle = await dirHandle.getFileHandle(finalName);
    const content = await readFile(fileHandle as FileSystemFileHandle);
    await setLastOpenedFile(finalName);
    onFileOpen(content, finalName);
  };

  const handleDeleteFile = async (entry: FileEntry) => {
    if (!dirHandle) return;
    const allowed = await ensureFolderPermission(dirHandle);
    if (!allowed) {
      alert("Folder permission required");
      return;
    }
    const confirm = window.confirm(`Delete "${entry.name}"?`);
    if (!confirm) return;
    await deleteFile(dirHandle, entry.name);
    if (currentFile === entry.name) {
      await setLastOpenedFile(null);
    }
    await refreshFiles(dirHandle);
  };

  const handleRename = async (entry: FileEntry) => {
    if (!dirHandle || !renameValue.trim()) return;
    const allowed = await ensureFolderPermission(dirHandle);
    if (!allowed) {
      alert("Folder permission required");
      return;
    }
    const newName = renameValue.trim();
    await renameFile(dirHandle, entry.name, newName);
    const finalName = newName.endsWith(".html") ? newName : `${newName}.html`;
    if (currentFile === entry.name) {
      await setLastOpenedFile(finalName);
      onFileOpen(await readFile(await dirHandle.getFileHandle(finalName)), finalName);
    }
    setRenaming(null);
    setRenameValue("");
    await refreshFiles(dirHandle);
  };

  const handleDisconnect = async () => {
    await clearStoredFolder();
    setDirHandle(null);
    setFolderName(null);
    setFiles([]);
  };

  return (
    <aside className="w-64 min-w-[256px] bg-sidebar-bg border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h2 className="text-sm font-semibold text-foreground mb-3">Files</h2>
        {!dirHandle ? (
          <button
            type="button"
            onClick={handleSelectFolder}
            className="w-full px-3 py-2 text-sm font-medium bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors cursor-pointer"
          >
            Select Folder
          </button>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted truncate flex-1" title={folderName || ""}>
              {folderName}
            </span>
            <button
              type="button"
              onClick={handleSelectFolder}
              className="text-xs text-accent hover:underline cursor-pointer whitespace-nowrap"
              title="Switch folder"
            >
              Switch
            </button>
            <button
              type="button"
              onClick={handleDisconnect}
              className="text-xs text-danger hover:underline cursor-pointer whitespace-nowrap"
              title="Disconnect folder"
            >
              ✕
            </button>
          </div>
        )}
      </div>

      {/* File List */}
      <div className="flex-1 overflow-y-auto p-2">
        {dirHandle && (
          <>
            {/* New File Button / Input */}
            {showNewFileInput ? (
              <div className="flex gap-1 mb-2">
                <input
                  type="text"
                  value={newFileName}
                  onChange={(e) => setNewFileName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleCreateFile();
                    if (e.key === "Escape") {
                      setShowNewFileInput(false);
                      setNewFileName("");
                    }
                  }}
                  placeholder="filename"
                  autoFocus
                  className="flex-1 px-2 py-1 text-sm border border-border rounded bg-white focus:outline-none focus:border-accent"
                />
                <button
                  type="button"
                  onClick={handleCreateFile}
                  className="px-2 py-1 text-sm bg-accent text-white rounded hover:bg-accent-hover cursor-pointer"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowNewFileInput(true)}
                className="w-full px-3 py-1.5 mb-2 text-sm text-accent border border-dashed border-border rounded-lg hover:bg-hover-bg transition-colors cursor-pointer"
              >
                + New File
              </button>
            )}

            {/* Files */}
            {files.length === 0 ? (
              <p className="text-xs text-muted text-center mt-8">
                No .html files found.
              </p>
            ) : (
              <ul className="space-y-0.5">
                {files.map((entry) => (
                  <li
                    key={entry.name}
                    className={`group flex items-center gap-1 px-2 py-1.5 rounded text-sm cursor-pointer transition-colors ${
                      currentFile === entry.name
                        ? "bg-active-bg text-accent font-medium"
                        : "hover:bg-hover-bg text-foreground"
                    }`}
                  >
                    {renaming === entry.name ? (
                      <div className="flex items-center gap-1 w-full">
                        <input
                          type="text"
                          value={renameValue}
                          onChange={(e) => setRenameValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleRename(entry);
                            if (e.key === "Escape") {
                              setRenaming(null);
                              setRenameValue("");
                            }
                          }}
                          autoFocus
                          className="flex-1 min-w-0 px-1 py-0.5 text-sm border border-accent rounded bg-white focus:outline-none"
                        />
                      </div>
                    ) : (
                      <>
                        <span
                          className="flex-1 truncate"
                          onClick={() => handleOpenFile(entry)}
                        >
                          {entry.name}
                        </span>
                        <div className="hidden group-hover:flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setRenaming(entry.name);
                              setRenameValue(entry.name.replace(".html", ""));
                            }}
                            className="text-xs text-muted hover:text-foreground cursor-pointer"
                            title="Rename"
                          >
                            ✎
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteFile(entry);
                            }}
                            className="text-xs text-muted hover:text-danger cursor-pointer"
                            title="Delete"
                          >
                            ✕
                          </button>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-border">
        <p className="text-[11px] text-muted text-center leading-relaxed">
          Offline Web Editor
          <br />
          Data stored on your device
        </p>
      </div>
    </aside>
  );
}
