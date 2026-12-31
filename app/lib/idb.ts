const DB_NAME = "editor-settings-db";
const DB_VERSION = 1;
const STORE_NAME = "settings";

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is not available in this environment."));
      return;
    }
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };

    request.onsuccess = (event) => {
      resolve((event.target as IDBOpenDBRequest).result);
    };

    request.onerror = () => {
      reject(request.error ?? new Error("Failed to open IndexedDB."));
    };
  });
}

export async function getItem<T>(key: string): Promise<T | null> {
  if (typeof window === "undefined") return null;
  try {
    const db = await openDB();
    return await new Promise<T | null>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);
      request.onsuccess = () => resolve((request.result as T) ?? null);
      request.onerror = () => reject(request.error ?? new Error("Failed to read from IndexedDB."));
    });
  } catch (err) {
    console.error("IndexedDB getItem failed:", err);
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.put(value, key);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error ?? new Error("Failed to write to IndexedDB."));
    });
  } catch (err) {
    console.error("IndexedDB setItem failed:", err);
    throw err;
  }
}

export async function removeItem(key: string): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readwrite");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.delete(key);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error ?? new Error("Failed to delete from IndexedDB."));
    });
  } catch (err) {
    console.error("IndexedDB removeItem failed:", err);
  }
}
