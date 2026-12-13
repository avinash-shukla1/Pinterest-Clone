export const examples = [
  [
    "1469854523086-cc02fe5d8800",
    "Road trip through the red rocks",
    "Travel",
    1.27,
  ],
  ["1434030216411-0b793f4b4173", "A quiet space to write", "Studio", 1],
  ["1540189549336-e6e99c3679fe", "Citrus and greens", "Food", 1.52],
  ["1505693416388-ac5ce068fe85", "Soft neutral interiors", "Interiors", 1.14],
  ["1472396961693-142e6e269027", "Valley mornings", "Outdoors", 1.56],
  ["1542204165-65bf26472b9b", "Back to film", "Studio", 0.93],
  ["1534447677768-be436bb09401", "A sky full of stars", "Outdoors", 1.14],
  ["1565299624946-b28f40a0ae38", "Friday pizza night", "Food", 1.4],
  ["1507525428034-b723cf961d3e", "Pastel shores", "Travel", 1.45],
  ["1518770660439-4636190af475", "Inside a circuit board", "Studio", 1.06],
].map(([id, title, category, height]) => ({
  _id: id,
  image: "/ideas/photo-" + id + ".jpg",
  title,
  category,
  height,
}));

export function visiblePins(pins, search, topic) {
  const query = search.trim().toLowerCase();
  return pins.filter(
    (pin) =>
      (topic === "All" || (pin.category || "Community") === topic) &&
      [pin.title, pin.description, pin.category, pin.user?.username].some((s) =>
        s?.toLowerCase().includes(query),
      ),
  );
}
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function persist(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* Keep this tab usable without browser storage. */
  }
}
const base = import.meta.env?.VITE_API_URL?.replace(/\/$/, "") || "";
export async function api(path, options) {
  const response = await fetch(base + "/api/" + path, options);
  const data = await response.json().catch(() => null);
  if (!response.ok || !data)
    throw new Error(
      data?.message || "Pinboard API unavailable. Please try again.",
    );
  return data;
}
