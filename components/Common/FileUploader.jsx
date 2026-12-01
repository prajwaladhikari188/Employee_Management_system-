import { useRef, useState } from "react";
import {
  Upload,
  Camera,
  FileText,
  RefreshCw,
  Trash2,
  Eye,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Replace,
} from "lucide-react";
import {
  DOCUMENT_ACCEPT,
  PHOTO_ACCEPT,
  deleteFileRecord,
  formatFileSize,
  getFileRecord,
  processAndStoreFile,
  validateUploadFile,
} from "../../utils/fileUpload";
import { VALIDATION } from "../../utils/constants";
import Modal from "./Modal";
import "./common.css";

export default function FileUploader({
  variant = "avatar",
  label = "Profile Photo",
  initials = "EM",
  value = null,
  fileMeta = null,
  documents = [],
  onChange,
  onDocumentsChange,
  maxSizeBytes = variant === "avatar" ? VALIDATION.MAX_FILE_SIZE : 10 * 1024 * 1024,
}) {
  const inputRef = useRef(null);
  const replaceInputRef = useRef(null);
  const lastFileRef = useRef(null);

  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState(() =>
    value || documents?.length ? "Saved" : "Idle"
  );
  const [error, setError] = useState("");
  const [replaceTargetId, setReplaceTargetId] = useState(null);
  const [previewDoc, setPreviewDoc] = useState(null);

  const isAvatarMode = variant === "avatar";
  const accept = isAvatarMode ? PHOTO_ACCEPT : DOCUMENT_ACCEPT;

  const handleFiles = async (fileList, replaceId = null) => {
    const selected = Array.from(fileList || []);
    if (!selected.length) return;

    setError("");
    setUploading(true);
    setUploadStatus("Uploading...");

    try {
      if (isAvatarMode) {
        const file = selected[0];
        lastFileRef.current = file;
        const validation = validateUploadFile(file, {
          allowPdf: false,
          maxSizeBytes,
        });

        if (!validation.valid) {
          setError(validation.error);
          setUploadStatus("Error");
          return;
        }

        const record = await processAndStoreFile(file, { kind: "photo" });
        if (fileMeta?.id) {
          await deleteFileRecord(fileMeta.id);
        }

        setUploadStatus("Saved");
        onChange?.(record.dataUrl, {
          id: record.id,
          name: record.name,
          size: record.size,
          type: record.type,
          uploadedAt: record.uploadedAt,
        });
      } else {
        const nextDocs = [...documents];

        for (const file of selected) {
          const validation = validateUploadFile(file, {
            allowPdf: true,
            maxSizeBytes,
          });
          if (!validation.valid) {
            setError(validation.error);
            setUploadStatus("Error");
            return;
          }

          const record = await processAndStoreFile(file, { kind: "document" });
          const docEntry = {
            id: record.id,
            name: record.name,
            size: record.size,
            type: record.type,
            isPdf: record.isPdf,
            dataUrl: record.dataUrl,
            uploadedAt: record.uploadedAt,
          };

          if (replaceId) {
            const idx = nextDocs.findIndex((d) => d.id === replaceId);
            if (idx >= 0) {
              await deleteFileRecord(replaceId);
              nextDocs[idx] = docEntry;
            } else {
              nextDocs.unshift(docEntry);
            }
          } else {
            nextDocs.unshift(docEntry);
          }
        }

        setUploadStatus("Saved");
        onDocumentsChange?.(nextDocs);
      }
    } catch (err) {
      setError(err?.message || "Upload failed. Please try again.");
      setUploadStatus("Error");
    } finally {
      setUploading(false);
      setReplaceTargetId(null);
      if (inputRef.current) inputRef.current.value = "";
      if (replaceInputRef.current) replaceInputRef.current.value = "";
    }
  };

  const handleRemoveAvatar = async () => {
    if (fileMeta?.id) {
      await deleteFileRecord(fileMeta.id);
    }
    lastFileRef.current = null;
    setError("");
    setUploadStatus("Idle");
    onChange?.("", null);
  };

  const handleReuploadAvatar = async () => {
    if (lastFileRef.current) {
      await handleFiles([lastFileRef.current]);
    } else {
      inputRef.current?.click();
    }
  };

  const handleRemoveDoc = async (docId) => {
    await deleteFileRecord(docId);
    const updated = documents.filter((doc) => doc.id !== docId);
    onDocumentsChange?.(updated);
    if (!updated.length) {
      setUploadStatus("Idle");
    }
  };

  const handleOpenPreview = async (doc) => {
    if (doc.dataUrl) {
      setPreviewDoc(doc);
      return;
    }
    const stored = await getFileRecord(doc.id);
    if (stored?.dataUrl) {
      setPreviewDoc({ ...doc, dataUrl: stored.dataUrl });
    } else {
      setError("File preview is unavailable in storage. Please re-upload.");
    }
  };

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer?.files?.length) {
      handleFiles(e.dataTransfer.files);
    }
  };

  if (isAvatarMode) {
    return (
      <div className="file-uploader-block">
        <div
          className={`avatar-upload-card ${isDragging ? "is-dragging" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
        >
          <div className="avatar-preview-ring">
            {value ? (
              <img
                src={value}
                alt={fileMeta?.name || "Uploaded profile photo"}
                className="avatar-preview-img"
              />
            ) : (
              <div className="avatar-preview-initials">{initials}</div>
            )}

            {uploading && (
              <div className="avatar-uploading-overlay" aria-label="Uploading">
                <Loader2 size={20} className="spin-icon" />
              </div>
            )}
          </div>

          <div className="avatar-upload-details">
            <div className="avatar-upload-header">
              <div>
                <strong>{label}</strong>
                <p>
                  Upload directly from your computer or phone (JPG, JPEG, PNG,
                  WEBP • Max {formatFileSize(maxSizeBytes)}).
                </p>
              </div>

              {uploadStatus !== "Idle" && (
                <span
                  className={`upload-status-pill ${
                    uploadStatus === "Saved"
                      ? "status-saved"
                      : uploadStatus === "Error"
                      ? "status-error"
                      : "status-uploading"
                  }`}
                >
                  {uploadStatus === "Saved" && <CheckCircle2 size={13} />}
                  {uploadStatus === "Error" && <AlertCircle size={13} />}
                  {uploadStatus === "Uploading..." && (
                    <Loader2 size={13} className="spin-icon" />
                  )}
                  <span>{uploadStatus}</span>
                </span>
              )}
            </div>

            {fileMeta && (
              <div className="uploaded-file-meta">
                <span>{fileMeta.name}</span>
                <small>{formatFileSize(fileMeta.size)}</small>
              </div>
            )}

            {error && (
              <div className="upload-error-banner" role="alert">
                <AlertCircle size={15} />
                <span>{error}</span>
              </div>
            )}

            <div className="upload-actions-row">
              <button
                type="button"
                className="primary-btn btn-compact-upload"
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
              >
                <Camera size={16} />
                <span>{value ? "Change Photo" : "Upload Photo"}</span>
              </button>

              <button
                type="button"
                className="secondary-btn btn-compact-upload"
                onClick={() => inputRef.current?.click()}
                disabled={uploading}
              >
                <Upload size={15} />
                <span>Choose File</span>
              </button>

              {value && (
                <>
                  <button
                    type="button"
                    className="secondary-btn btn-compact-upload"
                    onClick={handleReuploadAvatar}
                    disabled={uploading}
                  >
                    <RefreshCw size={15} />
                    <span>Re-upload</span>
                  </button>
                  <button
                    type="button"
                    className="danger-outline-btn btn-compact-upload"
                    onClick={handleRemoveAvatar}
                    disabled={uploading}
                  >
                    <Trash2 size={15} />
                    <span>Remove</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <input
            ref={inputRef}
            type="file"
            accept={accept}
            className="sr-only-input"
            aria-label={label}
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="file-uploader-block">
      <div
        className={`doc-dropzone ${isDragging ? "is-dragging" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={onDrop}
      >
        <div className="doc-dropzone-icon">
          {uploading ? (
            <Loader2 size={22} className="spin-icon" />
          ) : (
            <Upload size={22} />
          )}
        </div>

        <div className="doc-dropzone-copy">
          <strong>{label}</strong>
          <p>
            Select or drag &amp; drop files from your device (JPG, JPEG, PNG,
            WEBP, PDF • Max {formatFileSize(maxSizeBytes)}).
          </p>
        </div>

        <button
          type="button"
          className="primary-btn btn-compact-upload"
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
        >
          <Upload size={16} />
          <span>{uploading ? "Uploading..." : "Choose File"}</span>
        </button>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="sr-only-input"
          aria-label={label}
          onChange={(e) => handleFiles(e.target.files)}
        />

        <input
          ref={replaceInputRef}
          type="file"
          accept={accept}
          className="sr-only-input"
          aria-label="Replace document"
          onChange={(e) => handleFiles(e.target.files, replaceTargetId)}
        />
      </div>

      {error && (
        <div className="upload-error-banner" role="alert">
          <AlertCircle size={15} />
          <span>{error}</span>
        </div>
      )}

      {documents.length > 0 && (
        <div className="uploaded-docs-list">
          {documents.map((doc) => (
            <div className="uploaded-doc-item" key={doc.id}>
              <div className="uploaded-doc-thumb">
                {doc.isPdf || !doc.dataUrl ? (
                  <FileText size={22} />
                ) : (
                  <img src={doc.dataUrl} alt={doc.name} />
                )}
              </div>

              <div className="uploaded-doc-info">
                <strong>{doc.name}</strong>
                <div className="uploaded-doc-meta">
                  <span>{formatFileSize(doc.size)}</span>
                  <span className="upload-status-pill status-saved">
                    <CheckCircle2 size={12} /> Saved
                  </span>
                </div>
              </div>

              <div className="uploaded-doc-actions">
                <button
                  type="button"
                  className="secondary-btn btn-compact-upload"
                  onClick={() => handleOpenPreview(doc)}
                  title="Preview file"
                >
                  <Eye size={14} />
                  <span>Preview</span>
                </button>
                <button
                  type="button"
                  className="secondary-btn btn-compact-upload"
                  onClick={() => {
                    setReplaceTargetId(doc.id);
                    replaceInputRef.current?.click();
                  }}
                  title="Replace or re-upload"
                >
                  <Replace size={14} />
                  <span>Replace</span>
                </button>
                <button
                  type="button"
                  className="danger-outline-btn btn-compact-upload"
                  onClick={() => handleRemoveDoc(doc.id)}
                  aria-label={`Remove ${doc.name}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        title={previewDoc?.name || "Document Preview"}
        size="large"
      >
        {previewDoc && (
          <div className="doc-preview-modal-body">
            {previewDoc.isPdf ? (
              <iframe
                src={previewDoc.dataUrl}
                title={previewDoc.name}
                className="doc-preview-iframe"
              />
            ) : (
              <img
                src={previewDoc.dataUrl}
                alt={previewDoc.name}
                className="doc-preview-full-img"
              />
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
