import { Thumbnail, type ThumbnailProps } from "./Thumbnail";

/** Alias kept for older screens — same compact upload as portal-bk. */
export const ImageUpload = ({ preview, onSelect, label = "Upload photo" }: ThumbnailProps) => (
    <Thumbnail preview={preview} onSelect={onSelect} label={label} />
);
