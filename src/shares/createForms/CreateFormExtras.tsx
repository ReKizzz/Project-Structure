import { useEffect, useRef, useState, type ReactNode } from "react";
import { imageUrl } from "../../helpers/imageUrl";
import { InputLabel } from "../input/InputLabel";
import { ValidationMessage } from "../ValidationMessage";

export const FormField = ({
  name,
  label,
  required,
  children,
}: {
  name: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) => (
  <div className="create-form-field">
    <InputLabel
      htmlFor={name}
      name={label}
      required={required}
      requiredText="*"
    />
    {children}
    <ValidationMessage field={name} includeChildren />
  </div>
);

export function DraftNotice({ available, message, onRestore, onDiscard }: { available: boolean; message: string; onRestore: () => void; onDiscard: () => void }) {
  return <div className="create-draft-notice">{available && <div>A draft is saved on this device. <button type="button" onClick={onRestore}>Restore draft</button><button type="button" onClick={onDiscard}>Discard</button></div>}{message && <p role="status">{message}</p>}</div>;
}

export function FileDropzone({ id, accept, label, help, onFiles }: {
  id?: string;
  accept: string;
  label: string;
  help: string;
  onFiles: (files: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  return (
    <>
      <button
        type="button"
        className={dragging ? "create-dropzone is-dragging" : "create-dropzone"}
        onClick={() => input.current?.click()}
        onDragOver={event => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={event => {
          event.preventDefault();
          setDragging(false);
          if (event.dataTransfer.files.length) onFiles(Array.from(event.dataTransfer.files));
        }}
      >
        <i className="pi pi-cloud-upload" aria-hidden="true" />
        <strong>Drag &amp; drop {label} here, or <u>browse files</u></strong>
        <span>{help}</span>
      </button>
      <input ref={input} id={id} type="file" accept={accept} multiple hidden
        onChange={event => {
          if (event.target.files?.length) onFiles(Array.from(event.target.files));
          event.target.value = "";
        }}
      />
    </>
  );
}

export interface PreviewPhoto { file: File; url: string }
export function ProjectPhotos({ photos, onChange, existing, onClearExisting }: {
  photos: PreviewPhoto[];
  onChange: (photos: PreviewPhoto[]) => void;
  existing?: string | null;
  onClearExisting?: () => void;
}) {
  const [error, setError] = useState("");
  const urls = useRef(new Set<string>());
  const existingSrc = imageUrl(existing);
  const showExisting = Boolean(existingSrc && onClearExisting && photos.length === 0);
  const help = onClearExisting
    ? "The first new photo replaces the current cover image."
    : "The first photo is uploaded as the project cover image.";
  useEffect(() => () => { urls.current.forEach(url => URL.revokeObjectURL(url)); }, []);
  const add = (files: File[]) => {
    const valid = files.filter(file => ["image/jpeg", "image/png", "image/webp"].includes(file.type) && file.size <= 10 * 1024 * 1024);
    setError(valid.length !== files.length ? "Choose JPG, PNG, or WebP images no larger than 10MB each." : "");
    onChange([...photos, ...valid.map(file => { const url = URL.createObjectURL(file); urls.current.add(url); return { file, url }; })]);
  };
  return <section className="create-photo-section"><h2>Project Photos</h2><p>Upload a primary cover image and architectural gallery thumbnails for directory listings.</p><p className="create-help">{help}</p>
    <FileDropzone label="project photos" accept="image/jpeg,image/png,image/webp"
      help="JPG, PNG, WebP up to 10MB each. Recommended 16:9 landscape cover." onFiles={add} />
    {error && <p role="alert" className="create-upload-error">{error}</p>}
    {showExisting && <><div className="create-media-label">Current cover <span>Upload a new photo to replace it</span></div><div className="create-photo-grid"><article><img src={existingSrc ?? undefined} alt="Current project cover" /><button className="create-remove-photo" type="button" aria-label="Remove current cover" onClick={() => onClearExisting?.()}><i className="pi pi-trash" /></button><div><span>Current cover</span><small>Saved image</small></div></article></div></>}
    {photos.length > 0 && <><div className="create-media-label">Uploaded media ({photos.length}) <span>First image is used as primary cover</span></div><div className="create-photo-grid">{photos.map((photo, index) => <article key={photo.url}><img src={photo.url} alt={photo.file.name} /><button className="create-remove-photo" type="button" aria-label={`Remove ${photo.file.name}`} onClick={() => { URL.revokeObjectURL(photo.url); urls.current.delete(photo.url); onChange(photos.filter((_, current) => current !== index)); }}><i className="pi pi-trash" /></button><div><span>{photo.file.name}</span><small>{(photo.file.size / 1024 / 1024).toFixed(1)} MB</small></div>{index > 0 && <button className="create-cover-button" type="button" onClick={() => onChange([photo, ...photos.filter((_, current) => current !== index)])}>Use as cover</button>}</article>)}</div></>}
  </section>;
}
