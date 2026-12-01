import { VALIDATION } from "./constants.js";

export const PHOTO_ACCEPT = ".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp";
export const DOCUMENT_ACCEPT =
  ".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf";

const PHOTO_MIME_TYPES = new Set(VALIDATION.ALLOWED_IMAGE_TYPES);
const DOCUMENT_MIME_TYPES = new Set([
  ...VALIDATION.ALLOWED_IMAGE_TYPES,
  "application/pdf",
]);

const PHOTO_EXTENSIONS = /\.(jpe?g|png|webp)$/i;
const DOCUMENT_EXTENSIONS = /\.(jpe?g|png|webp|pdf)$/i;

const DB_NAME = "ems_file_storage";
const STORE_NAME = "files";
const DB_VERSION = 1;

export function formatFileSize(bytes = 0) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1
  );
  const value = bytes / 1024 ** index;
  return `${value >= 10 || index === 0 ? Math.round(value) : value.toFixed(1)} ${units[index]}`;
}

export function validateUploadFile(file, { allowPdf = false, maxSizeBytes = VALIDATION.MAX_FILE_SIZE } = {}) {
  if (!file) {
    return { valid: false, error: "Please choose a file to upload." };
  }

  const allowedTypes = allowPdf ? DOCUMENT_MIME_TYPES : PHOTO_MIME_TYPES;
  const allowedExt = allowPdf ? DOCUMENT_EXTENSIONS : PHOTO_EXTENSIONS;
  const typeValid = file.type ? allowedTypes.has(file.type) : false;
  const extValid = allowedExt.test(file.name || "");

  if (!typeValid && !extValid) {
    return {
      valid: false,
      error: allowPdf
        ? "Unsupported file format. Allowed formats: JPG, JPEG, PNG, WEBP, and PDF."
        : "Unsupported image format. Allowed formats: JPG, JPEG, PNG, and WEBP.",
    };
  }

  if (file.size > maxSizeBytes) {
    return {
      valid: false,
      error: `File "${file.name}" exceeds the ${formatFileSize(maxSizeBytes)} limit.`,
    };
  }

  return { valid: true, error: "" };
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = () => reject(new Error("Failed to read file from device."));
    reader.readAsDataURL(file);
  });
}

function optimizeImageDataUrl(dataUrl, maxDimension = 512, mimeType = "image/jpeg", quality = 0.86) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const { width, height } = img;
      if (!width || !height) {
        resolve(dataUrl);
        return;
      }

      const scale = Math.min(1, maxDimension / Math.max(width, height));
      const targetWidth = Math.max(1, Math.round(width * scale));
      const targetHeight = Math.max(1, Math.round(height * scale));

      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(dataUrl);
        return;
      }

      ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
      const outType =
        mimeType === "image/png" || mimeType === "image/webp"
          ? mimeType
          : "image/jpeg";
      try {
        resolve(canvas.toDataURL(outType, quality));
      } catch {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function openFileDatabase() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB is unavailable"));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "id" });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Database open failed"));
  });
}

export async function saveFileRecord(record) {
  try {
    const db = await openFileDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Fallback gracefully; metadata + dataUrl remain persisted in state/localStorage.
  }
  return record;
}

export async function getFileRecord(id) {
  try {
    const db = await openFileDatabase();
    const result = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return result;
  } catch {
    return null;
  }
}

export async function deleteFileRecord(id) {
  if (!id) return;
  try {
    const db = await openFileDatabase();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Ignore cleanup failures.
  }
}

export async function processAndStoreFile(file, { kind = "photo" } = {}) {
  const isPdf = file.type === "application/pdf" || /\.pdf$/i.test(file.name);
  const rawDataUrl = await readAsDataUrl(file);

  const dataUrl = isPdf
    ? rawDataUrl
    : await optimizeImageDataUrl(
        rawDataUrl,
        kind === "photo" ? 480 : 1400,
        file.type || "image/jpeg",
        0.86
      );

  const record = {
    id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: file.name,
    size: file.size,
    type: file.type || (isPdf ? "application/pdf" : "image/jpeg"),
    isPdf,
    dataUrl,
    uploadedAt: new Date().toISOString(),
  };

  await saveFileRecord(record);
  return record;
}
