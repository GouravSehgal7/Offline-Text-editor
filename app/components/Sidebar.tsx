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
  getErrorMessage,
} from "@/app/lib/filesystem";

interface SidebarProps {
  onFileOpen: (content: string, fileName: string) => void;
  currentFile: string | null;
  isModified: boolean;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  onFileOpen,
  currentFile,
  isModified,
  isOpen,
  onClose,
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
    const allowed = await ensureFolderPermission(handle);
    if (!allowed) {
      throw new Error("Folder permission was not granted.");
    }
    const entries = await listFiles(handle);
    setFiles(entries);
  }, []);

  const onFileOpenRef = useRef(onFileOpen);
  useEffect(() => {
    onFileOpenRef.current = onFileOpen;
  });

  useEffect(() => {
    async function init() {
      try {
        const handle = await getLastUsedFolder();
        if (!handle) return;
        setDirHandle(handle);
        setFolderName(handle.name);
        await refreshFiles(handle);
        const lastFile = await getLastOpenedFile();
        if (lastFile) {
          try {
            const fileHandle = await handle.getFileHandle(lastFile);
            const content = await readFile(fileHandle as FileSystemFileHandle);
            onFileOpenRef.current(content, lastFile);
          } catch (err) {
            console.error("Failed to restore last opened file:", err);
            await setLastOpenedFile(null);
          }
        }
      } catch (err) {
        console.error("Failed to initialize folder:", err);
        window.alert(getErrorMessage(err, "Failed to load the previously selected folder."));
      }
    }
    void init();
  }, [refreshFiles]);

  const handleSelectFolder = async () => {
    try {
      const handle = await selectFolder();
      if (!handle) return;
      setDirHandle(handle);
      setFolderName(handle.name);
      await refreshFiles(handle);
      onClose();
    } catch (err) {
      console.error("Failed to select folder:", err);
      window.alert(getErrorMessage(err, "Failed to select folder."));
    }
  };

  const handleOpenFile = async (entry: FileEntry) => {
    if (isModified) {
      const proceed = window.confirm("You have unsaved changes. Discard and open another file?");
      if (!proceed) return;
    }
    try {
      if (dirHandle) {
        const allowed = await ensureFolderPermission(dirHandle);
        if (!allowed) {
          window.alert("Folder permission is required to open files.");
          return;
        }
      }
      const content = await readFile(entry.handle);
      await setLastOpenedFile(entry.name);
      onFileOpen(content, entry.name);
      onClose();
    } catch (err) {
      console.error("Failed to open file:", err);
      window.alert(getErrorMessage(err, "Failed to open file."));
    }
  };

  const handleCreateFile = async () => {
    if (!dirHandle || !newFileName.trim()) return;
    try {
      const allowed = await ensureFolderPermission(dirHandle);
      if (!allowed) {
        window.alert("Folder permission is required.");
        return;
      }
      const name = newFileName.trim();
      const finalName = name.endsWith(".html") ? name : `${name}.html`;
      await createFile(dirHandle, name);
      setNewFileName("");
      setShowNewFileInput(false);
      await refreshFiles(dirHandle);
      const fileHandle = await dirHandle.getFileHandle(finalName);
      const content = await readFile(fileHandle as FileSystemFileHandle);
      await setLastOpenedFile(finalName);
      onFileOpen(content, finalName);
      onClose();
    } catch (err) {
      console.error("Failed to create file:", err);
      window.alert(getErrorMessage(err, "Failed to create file."));
    }
  };

  const handleDeleteFile = async (entry: FileEntry) => {
    if (!dirHandle) return;
    const confirmed = window.confirm(`Delete "${entry.name}"?`);
    if (!confirmed) return;
    try {
      const allowed = await ensureFolderPermission(dirHandle);
      if (!allowed) {
        window.alert("Folder permission is required.");
        return;
      }
      await deleteFile(dirHandle, entry.name);
      if (currentFile === entry.name) {
        await setLastOpenedFile(null);
      }
      await refreshFiles(dirHandle);
    } catch (err) {
      console.error("Failed to delete file:", err);
      window.alert(getErrorMessage(err, "Failed to delete file."));
    }
  };

  const handleRename = async (entry: FileEntry) => {
    if (!dirHandle || !renameValue.trim()) return;
    try {
      const allowed = await ensureFolderPermission(dirHandle);
      if (!allowed) {
        window.alert("Folder permission is required.");
        return;
      }
      const newName = renameValue.trim();
      const finalName = newName.endsWith(".html") ? newName : `${newName}.html`;
      await renameFile(dirHandle, entry.name, newName);
      if (currentFile === entry.name) {
        await setLastOpenedFile(finalName);
        const renamedHandle = await dirHandle.getFileHandle(finalName);
        const content = await readFile(renamedHandle);
        onFileOpen(content, finalName);
      }
      setRenaming(null);
      setRenameValue("");
      await refreshFiles(dirHandle);
    } catch (err) {
      console.error("Failed to rename file:", err);
      window.alert(getErrorMessage(err, "Failed to rename file."));
    }
  };

  const handleDisconnect = async () => {
    try {
      await clearStoredFolder();
      setDirHandle(null);
      setFolderName(null);
      setFiles([]);
    } catch (err) {
      console.error("Failed to disconnect folder:", err);
      window.alert(getErrorMessage(err, "Failed to disconnect folder."));
    }
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 max-w-[85vw] bg-sidebar-bg border-r border-border flex flex-col h-full transform transition-transform duration-200 md:static md:z-auto md:translate-x-0 md:w-64 md:min-w-[256px] md:max-w-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold text-foreground">Files</h2>
          <button
            type="button"
            onClick={onClose}
            className="md:hidden text-muted hover:text-foreground cursor-pointer p-1"
            title="Close"
            aria-label="Close files"
          >
            ✕
          </button>
        </div>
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
                        <div className="flex md:hidden md:group-hover:flex items-center gap-1">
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
    </>
  );
}
