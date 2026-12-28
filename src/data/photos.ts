import sizes from "./photo-sizes.json";

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default", query: "?url" });

export type PhotoName = keyof typeof sizes;

export const photo = (name: PhotoName) => {
  const [width, height] = sizes[name];
  const full = files[`../assets/img/${name}.webp`];
  return { full, small: files[`../assets/img/${name}-640.webp`] ?? full, width, height };
};

/** Where each photo keeps its main object, for frames that cannot show all of it. */
export const focus: Partial<Record<PhotoName, string>> = {
  "villa-seeblick": "30% 50%",
  "haus-nebel": "78% 60%",
  "haus-huegel": "50% 30%",
  "haus-am-hang": "80% 50%",
  "schulhaus-curtins": "50% 72%",
  "anna-brunner": "50% 10%",
  "marco-vitali": "50% 10%",
  "drawing-woman": "50% 10%",
  "model-hands": "50% 45%",
};
