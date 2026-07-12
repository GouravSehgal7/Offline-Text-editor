const DB_NAME = "editor-settings-db";
const DB_VERSION = 1;
const STORE_NAME = "settings";

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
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
    
    request.onerror = (event) => {
      reject((event.target as IDBOpenDBRequest).error);
    };
  });
}

export async function getItem<T>(key: string): Promise<T | null> {
  if (typeof window === "undefined") return null;
  
  try {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const transaction = db.transaction(STORE_NAME, "readonly");
      const store = transaction.objectStore(STORE_NAME);
      const request = store.get(key);
      
      request.onsuccess = () => {
        resolve(request.result ?? null);
      };
      
      request.onerror = () => {
        reject(request.error);
      };
    });
  } catch {
    return null;
  }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  if (typeof window === "undefined") return;
  
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    console.log(" setitem storage value ", value);
    const request = store.put(value, key);
    
    request.onsuccess = () => {
      console.log("on success save " );
      resolve();
    };
    
    request.onerror = () => {
      reject(request.error);
    };
  });
}

export async function removeItem(key: string): Promise<void> {
  if (typeof window === "undefined") return;
  
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.delete(key);
    
    request.onsuccess = () => {
      resolve();
    };
    
    request.onerror = () => {
      reject(request.error);
    };
  });
}
