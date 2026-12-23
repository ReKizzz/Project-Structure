import type { ChangeEvent } from "react";
import { useEffect, useId, useMemo, useState } from "react";
import { imageUrl } from "../helpers/imageUrl";

/**
 * Multi image picker matching portal-bk PhotoUpload:
 * [dropzone] [existing…] [new files…]
 */
export const MultiPhotoUpload = ({
    existing = [],
    files = [],
    onFilesChange,
    onExistingChange,
    label = "Add photos",
    maxFiles = 20,
    invalid = false,
}: { existing?: string[]; files?: File[]; onFilesChange?: (files: File[]) => void; onExistingChange?: (paths: string[]) => void; label?: string; maxFiles?: number; invalid?: boolean }) => {
    const reactId = useId();
    const inputId = `photos-${reactId.replace(/:/g, "")}`;
    const [previews, setPreviews] = useState<string[]>([]);

    const existingList = useMemo(
        () => (Array.isArray(existing) ? existing.filter(Boolean) : []),
        [existing]
    );

    useEffect(() => {
        const urls = files.map((file) => URL.createObjectURL(file));
        setPreviews(urls);
        return () => urls.forEach((url) => URL.revokeObjectURL(url));
    }, [files]);

    const onPick = (e: ChangeEvent<HTMLInputElement>) => {
        const picked = Array.from(e.target.files || []);
        if (!picked.length) return;
        const next = [...files, ...picked].slice(0, maxFiles);
        onFilesChange?.(next);
        e.target.value = "";
    };

    const removeFile = (index: number) => {
        onFilesChange?.(files.filter((_, i) => i !== index));
    };

    const removeExisting = (index: number) => {
        onExistingChange?.(existingList.filter((_, i) => i !== index));
    };

    return (
        <div className="flex align-items-start gap-3 flex-wrap">
            <button
                type="button"
                className={`file-upload-tile ${invalid ? "file-upload-tile--invalid" : ""}`}
                aria-label={label}
                title={label}
                onClick={() => document.getElementById(inputId)?.click()}
            >
                <i className="pi pi-upload" style={{ fontSize: "1.25rem", color: "#6c757d" }}></i>
            </button>

            <input
                id={inputId}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={onPick}
            />

            {existingList.map((path, index) => (
                <div key={`existing-${path}-${index}`} className="file-upload-preview relative">
                    <img src={imageUrl(path) ?? undefined} alt="" />
                    {onExistingChange && (
                        <button
                            type="button"
                            className="file-upload-remove"
                            aria-label="Remove photo"
                            onClick={() => removeExisting(index)}
                        >
                            <i className="pi pi-times"></i>
                        </button>
                    )}
                </div>
            ))}

            {files.map((file, index) => (
                <div key={`file-${file.name}-${index}`} className="file-upload-preview relative">
                    <img src={previews[index]} alt={file.name} />
                    <button
                        type="button"
                        className="file-upload-remove"
                        aria-label={`Remove ${file.name}`}
                        onClick={() => removeFile(index)}
                    >
                        <i className="pi pi-times"></i>
                    </button>
                </div>
            ))}
        </div>
    );
};
