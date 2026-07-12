import { getItem, setItem, removeItem } from "./idb";

const FOLDER_HANDLE_KEY = "editor-folder-handle";
const LAST_FILE_KEY = "editor-last-file";

export interface FileEntry {
  name: string;
  handle: FileSystemFileHandle;
}

async function getStoredFolderHandle(): Promise<FileSystemDirectoryHandle | null> {
  if (typeof window === "undefined") return null;
  try {
    const handle = await getItem<FileSystemDirectoryHandle>(FOLDER_HANDLE_KEY);
    console.log("getStoredFolderHandle ",handle);
    if (!handle) return null;
    return handle;
  } catch {
    await removeItem(FOLDER_HANDLE_KEY);
    return null;
  }
}

export async function ensureFolderPermission(
  handle: FileSystemDirectoryHandle
): Promise<boolean> {
  const permission = await handle.queryPermission({
    mode: "readwrite",
  });
  if (permission === "granted") {
    return true;
  }
  const requested = await handle.requestPermission({
    mode: "readwrite",
  });
  return requested.state === "granted";
}

export async function requestFolderPermission(
  handle: FileSystemDirectoryHandle
): Promise<boolean> {
  const permission = await handle.requestPermission({ mode: "readwrite" });
  return permission.state === "granted";
}

export async function selectFolder(): Promise<FileSystemDirectoryHandle | null> {
  try {
    const handle = await window.showDirectoryPicker({ mode: "readwrite" });
    await setItem(FOLDER_HANDLE_KEY, handle);
    return handle;
  } catch {
    return null;
  }
}

export async function getLastUsedFolder(): Promise<FileSystemDirectoryHandle | null> {
  const handle = await getStoredFolderHandle();
  console.log("getLastUsedFolder",handle);
  if (!handle) {
    return null;
  }
  return handle;
}

export async function listFiles(
  dirHandle: FileSystemDirectoryHandle
): Promise<FileEntry[]> {
  const files: FileEntry[] = [];
  for await (const [name, handle] of dirHandle.entries()) {
    if (handle.kind === "file" && name.endsWith(".html")) {
      files.push({ name, handle: handle as FileSystemFileHandle });
    }
  }
  files.sort((a, b) => a.name.localeCompare(b.name));
  return files;
}

export async function readFile(
  fileHandle: FileSystemFileHandle
): Promise<string> {
  const file = await fileHandle.getFile();
  return await file.text();
}

export async function writeFile(
  fileHandle: FileSystemFileHandle,
  content: string
): Promise<void> {
  const writable = await fileHandle.createWritable();
  await writable.write(content);
  await writable.close();
  console.log("writing done");
  
}

export async function createFile(
  dirHandle: FileSystemDirectoryHandle,
  fileName: string
): Promise<FileSystemFileHandle> {
  const name = fileName.endsWith(".html") ? fileName : `${fileName}.html`;
  return await dirHandle.getFileHandle(name, { create: true });
}

export async function deleteFile(
  dirHandle: FileSystemDirectoryHandle,
  fileName: string
): Promise<void> {
  await dirHandle.removeEntry(fileName);
}

export async function renameFile(
  dirHandle: FileSystemDirectoryHandle,
  oldName: string,
  newName: string
): Promise<FileSystemFileHandle> {
  const oldHandle = await dirHandle.getFileHandle(oldName);
  const content = await readFile(oldHandle);
  const finalName = newName.endsWith(".html") ? newName : `${newName}.html`;
  await deleteFile(dirHandle, oldName);
  const newHandle = await dirHandle.getFileHandle(finalName, { create: true });
  await writeFile(newHandle, content);
  return newHandle;
}

export async function setLastOpenedFile(fileName: string | null) {
  if (fileName) {
    await setItem(LAST_FILE_KEY, fileName);
  } else {
    await removeItem(LAST_FILE_KEY);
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
