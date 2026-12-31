import { getItem, setItem, removeItem } from "./idb";

const FOLDER_HANDLE_KEY = "editor-folder-handle";
const LAST_FILE_KEY = "editor-last-file";

export interface FileEntry {
  name: string;
  handle: FileSystemFileHandle;
}

export function isAbortError(err: unknown): boolean {
  return err instanceof DOMException && err.name === "AbortError";
}

export function getErrorMessage(err: unknown, fallback: string): string {
  if (err instanceof Error && err.message) return err.message;
  return fallback;
}

async function getStoredFolderHandle(): Promise<FileSystemDirectoryHandle | null> {
  if (typeof window === "undefined") return null;
  try {
    const handle = await getItem<FileSystemDirectoryHandle>(FOLDER_HANDLE_KEY);
    if (!handle) return null;
    return handle;
  } catch (err) {
    console.error("Failed to read stored folder handle:", err);
    await removeItem(FOLDER_HANDLE_KEY);
    return null;
  }
}

export async function ensureFolderPermission(
  handle: FileSystemDirectoryHandle
): Promise<boolean> {
  try {
    const permission = await handle.queryPermission({ mode: "readwrite" });
    if (permission === "granted") return true;
    const requested = await handle.requestPermission({ mode: "readwrite" });
    return requested.state === "granted";
  } catch (err) {
    console.error("Failed to verify folder permission:", err);
    return false;
  }
}

export async function requestFolderPermission(
  handle: FileSystemDirectoryHandle
): Promise<boolean> {
  try {
    const permission = await handle.requestPermission({ mode: "readwrite" });
    return permission.state === "granted";
  } catch (err) {
    console.error("Failed to request folder permission:", err);
    return false;
  }
}

export async function selectFolder(): Promise<FileSystemDirectoryHandle | null> {
  try {
    if (typeof window === "undefined" || !window.showDirectoryPicker) {
      throw new Error("This browser does not support the File System Access API.");
    }
    const handle = await window.showDirectoryPicker({ mode: "readwrite" });
    await setItem(FOLDER_HANDLE_KEY, handle);
    return handle;
  } catch (err) {
    if (isAbortError(err)) return null;
    console.error("Failed to select folder:", err);
    throw err;
  }
}

export async function getLastUsedFolder(): Promise<FileSystemDirectoryHandle | null> {
  return await getStoredFolderHandle();
}

export async function listFiles(
  dirHandle: FileSystemDirectoryHandle
): Promise<FileEntry[]> {
  const files: FileEntry[] = [];
  try {
    for await (const [name, handle] of dirHandle.entries()) {
      if (handle.kind === "file" && name.endsWith(".html")) {
        files.push({ name, handle: handle as FileSystemFileHandle });
      }
    }
  } catch (err) {
    console.error("Failed to list files:", err);
    throw new Error("Could not read files from the selected folder.");
  }
  files.sort((a, b) => a.name.localeCompare(b.name));
  return files;
}

export async function readFile(
  fileHandle: FileSystemFileHandle
): Promise<string> {
  try {
    const file = await fileHandle.getFile();
    return await file.text();
  } catch (err) {
    console.error("Failed to read file:", err);
    throw new Error("Could not read the selected file.");
  }
}

export async function writeFile(
  fileHandle: FileSystemFileHandle,
  content: string
): Promise<void> {
  try {
    const writable = await fileHandle.createWritable();
    try {
      await writable.write(content);
      await writable.close();
    } catch (err) {
      try {
        await writable.abort();
      } catch {
        // ignore abort errors during cleanup
      }
      throw err;
    }
  } catch (err) {
    console.error("Failed to write file:", err);
    throw new Error("Could not save the file.");
  }
}

export async function createFile(
  dirHandle: FileSystemDirectoryHandle,
  fileName: string
): Promise<FileSystemFileHandle> {
  const name = fileName.endsWith(".html") ? fileName : `${fileName}.html`;
  try {
    return await dirHandle.getFileHandle(name, { create: true });
  } catch (err) {
    console.error("Failed to create file:", err);
    throw new Error("Could not create the file.");
  }
}

export async function deleteFile(
  dirHandle: FileSystemDirectoryHandle,
  fileName: string
): Promise<void> {
  try {
    await dirHandle.removeEntry(fileName);
  } catch (err) {
    console.error("Failed to delete file:", err);
    throw new Error("Could not delete the file.");
  }
}

export async function renameFile(
  dirHandle: FileSystemDirectoryHandle,
  oldName: string,
  newName: string
): Promise<FileSystemFileHandle> {
  const finalName = newName.endsWith(".html") ? newName : `${newName}.html`;
  if (finalName === oldName) {
    try {
      return await dirHandle.getFileHandle(oldName);
    } catch (err) {
      console.error("Failed to access file during rename:", err);
      throw new Error("Could not rename the file.");
    }
  }
  try {
    const oldHandle = await dirHandle.getFileHandle(oldName);
    const content = await readFile(oldHandle);
    await deleteFile(dirHandle, oldName);
    const newHandle = await dirHandle.getFileHandle(finalName, { create: true });
    await writeFile(newHandle, content);
    return newHandle;
  } catch (err) {
    console.error("Failed to rename file:", err);
    if (err instanceof Error && err.message) throw err;
    throw new Error("Could not rename the file.");
  }
}

export async function setLastOpenedFile(fileName: string | null) {
  try {
    if (fileName) {
      await setItem(LAST_FILE_KEY, fileName);
    } else {
      await removeItem(LAST_FILE_KEY);
    }
  } catch (err) {
    console.error("Failed to persist last opened file:", err);
  }
}

export async function getLastOpenedFile(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  return await getItem(LAST_FILE_KEY);
}

export async function clearStoredFolder() {
  await removeItem(FOLDER_HANDLE_KEY);
  await removeItem(LAST_FILE_KEY);
}
