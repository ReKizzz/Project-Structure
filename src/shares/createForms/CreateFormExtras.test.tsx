import { fireEvent, render, screen, renderHook, act } from "@testing-library/react";
import { FileDropzone, ProjectPhotos, type PreviewPhoto } from "./CreateFormExtras";
import { useCreateDraft } from "./useCreateDraft";
import { keys } from "../../constants/config";

beforeEach(() => {
  localStorage.clear();
  localStorage.setItem(keys.USER, JSON.stringify({ id: "owner-a" }));
  URL.createObjectURL = jest.fn(() => `blob:photo-${Math.random()}`);
  URL.revokeObjectURL = jest.fn();
});

test("drafts require explicit restoration and remain scoped to the account and form", () => {
  const { result } = renderHook(() => useCreateDraft("project", { name: "", latitude: null as number | null }));
  act(() => result.current.save({ name: "Saved Project", latitude: 12 }));
  expect(result.current.available).toBe(true);
  let restored: unknown;
  act(() => { restored = result.current.restore(); });
  expect(restored).toEqual({ name: "Saved Project", latitude: 12 });
  const otherForm = renderHook(() => useCreateDraft("zone", { name: "" }));
  expect(otherForm.result.current.available).toBe(false);
  localStorage.setItem(keys.USER, JSON.stringify({ id: "owner-b" }));
  const otherAccount = renderHook(() => useCreateDraft("project", { name: "" }));
  expect(otherAccount.result.current.available).toBe(false);
  act(() => result.current.clear());
  expect(localStorage.getItem("portal:create-draft:owner-a:project")).toBeNull();
});

test("photo picker rejects invalid images and supports cover selection and removal", () => {
  let photos: PreviewPhoto[] = [];
  const onChange = (next: PreviewPhoto[]) => { photos = next; };
  const view = render(<ProjectPhotos photos={photos} onChange={onChange} />);
  const first = new File(["a"], "cover.jpg", { type: "image/jpeg" });
  const second = new File(["b"], "gallery.png", { type: "image/png" });
  const invalid = new File(["text"], "invalid.txt", { type: "text/plain" });
  fireEvent.change(view.container.querySelector('input[type="file"]')!, { target: { files: [first, second, invalid] } });
  expect(photos.map(photo => photo.file.name)).toEqual(["cover.jpg", "gallery.png"]);
  expect(screen.getByRole("alert")).toHaveTextContent("no larger than 10MB");
  view.rerender(<ProjectPhotos photos={photos} onChange={onChange} />);
  fireEvent.click(screen.getByRole("button", { name: "Use as cover" }));
  expect(photos[0].file.name).toBe("gallery.png");
  view.rerender(<ProjectPhotos photos={photos} onChange={onChange} />);
  fireEvent.click(screen.getByRole("button", { name: "Remove gallery.png" }));
  expect(photos).toHaveLength(1);
  expect(URL.revokeObjectURL).toHaveBeenCalled();
});

test("the dropzone accepts multiple dropped and browsed files without submitting the form", () => {
  const onFiles = jest.fn();
  const view = render(<FileDropzone id="media" label="files" help="Add media" accept="audio/mpeg,video/mp4" onFiles={onFiles} />);
  const zone = screen.getByRole("button", { name: /browse files/i });
  const input = view.container.querySelector<HTMLInputElement>("#media")!;
  const files = [new File(["audio"], "note.mp3"), new File(["video"], "video.mp4")];
  expect(zone).toHaveAttribute("type", "button");
  expect(fireEvent.dragOver(zone)).toBe(false);
  expect(zone).toHaveClass("is-dragging");
  fireEvent.drop(zone, { dataTransfer: { files } });
  expect(zone).not.toHaveClass("is-dragging");
  expect(onFiles).toHaveBeenNthCalledWith(1, files);
  const browse = jest.spyOn(input, "click");
  fireEvent.click(zone);
  expect(browse).toHaveBeenCalledTimes(1);
  fireEvent.change(input, { target: { files } });
  expect(onFiles).toHaveBeenNthCalledWith(2, files);
});
