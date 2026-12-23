import type { ChangeEvent, MouseEvent } from "react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Button } from "primereact/button";
import { imageUrl } from "../helpers/imageUrl";

const TILE = 96;

const isLikelyImagePath = (value: unknown) => {
  if (!value || typeof value !== "string") return true;
  const path = value.split("?")[0].toLowerCase();
  return !/\.(pdf|doc|docx|xls|xlsx|zip)$/.test(path);
};

export interface ThumbnailProps {
  preview?: string | null;
  existing?: string | null;
  onSelect?: (file?: File) => void;
  onChange?: (file?: File) => void;
  accept?: string;
  label?: string;
  invalid?: boolean;
  showExisting?: boolean;
}

export const Thumbnail = ({
  preview,
  existing,
  onSelect,
  onChange,
  accept = "image/*",
  label = "Upload",
  invalid = false,
  showExisting = true,
}: ThumbnailProps) => {
  const reactId = useId();
  const inputId = `file-${reactId.replace(/:/g, "")}`;
  const inputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const rawExisting = existing ?? preview;
  const existingSrc = useMemo<string | undefined>(() => {
    const resolved = imageUrl(rawExisting);
    return resolved || undefined;
  }, [rawExisting]);
  const existingIsImage = isLikelyImagePath(
    typeof rawExisting === "string" ? rawExisting : existingSrc,
  );
  const canShowExisting =
    Boolean(showExisting && existingSrc && !file && existingIsImage) &&
    failedSrc !== existingSrc;

  useEffect(() => {
    if (!file || !file.type.startsWith("image/")) {
      setFilePreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setFilePreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const notify = (next?: File) => {
    setFile(next ?? null);
    onSelect?.(next);
    onChange?.(next);
  };

  const onPick = (e: ChangeEvent<HTMLInputElement>) => {
    const next = e.target.files?.[0];
    e.target.value = "";
    if (!next) return;
    notify(next);
  };

  const clearFile = (e: MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    notify(undefined);
  };

  return (
    <div className="flex align-items-start gap-3 flex-wrap w-full">
      <button
        type="button"
        className={`file-upload-tile ${invalid ? "file-upload-tile--invalid" : ""}`}
        style={{ width: TILE, height: TILE }}
        aria-label={label}
        title={label}
        onClick={() => inputRef.current?.click()}
      >
        <i
          className="pi pi-upload"
          style={{ fontSize: "1.25rem", color: "#6c757d" }}
          aria-hidden="true"
        />
      </button>

      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        className="hidden"
        onChange={onPick}
      />

      {canShowExisting && existingSrc && (
        <div
          className="file-upload-preview"
          style={{ width: TILE, height: TILE }}
        >
          <img
            key={existingSrc}
            src={existingSrc}
            alt="Current file"
            onError={() => setFailedSrc(existingSrc)}
          />
        </div>
      )}

      {file && (
        <div
          className="file-upload-preview relative"
          style={{ width: TILE, height: TILE }}
        >
          {filePreview ? (
            <img src={filePreview} alt={file.name} />
          ) : (
            <div className="file-upload-file-name">
              <i className="pi pi-file" aria-hidden="true" />
              <small>{file.name}</small>
            </div>
          )}

          <Button
            type="button"
            icon="pi pi-times"
            rounded
            text
            severity="danger"
            size="small"
            className="file-upload-remove"
            aria-label={`Remove ${file.name}`}
            onClick={clearFile}
          />
        </div>
      )}
    </div>
  );
};

export const TILE_SIZE = TILE;
