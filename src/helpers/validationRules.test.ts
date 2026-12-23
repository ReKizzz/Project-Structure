import { formBuilder } from "./formBuilder";

test("preserves removal, retained paths and new files in multipart updates", () => {
  const replacement = new File(["sample"], "replacement.png", {
    type: "image/png",
  });
  const stored = "uploads/properties/existing.jpg";

  const values = { area_sqm: 0, bedrooms: 0, photos: [stored, replacement] };
  const options = {
    spoofPut: true,
    fileFields: ["photos"],
    keepStringPaths: ["photos"],
  };
  const body = formBuilder(values, values, options);
  expect(body.get("area_sqm")).toBe("0");
  expect(body.get("bedrooms")).toBe("0");
  expect(body.get("photos[0]")).toBe(stored);
  expect(body.get("photos[1]")).toBe(replacement);
  expect(body.get("_method")).toBe("PUT");
  expect(formBuilder({ photos: [] }, values, options).get("photos")).toBe("");
  expect(formBuilder({ bedrooms: 0 }, values, options).has("photos")).toBe(
    false,
  );
});
