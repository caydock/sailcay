export type IconName = "truck" | "return" | "lock" | "star";

type CircleDef = {
  cx: number;
  cy: number;
  r: number;
};

export type IconDef = {
  viewBox?: string;
  paths: string[];
  circles?: CircleDef[];
};

/** Stroke icons (24×24) shared by storefront Icon components. */
export const icons: Record<IconName, IconDef> = {
  truck: {
    paths: [
      "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",
      "M15 18H9",
      "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      "M16 8V6a2 2 0 0 0-2-2h-1",
    ],
    circles: [
      { cx: 17, cy: 18, r: 2 },
      { cx: 7, cy: 18, r: 2 },
    ],
  },
  return: {
    paths: [
      "M3 7v6h6",
      "M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13",
    ],
  },
  lock: {
    paths: [
      "M12 17v-2",
      "M7 11V7a5 5 0 0 1 10 0v4",
      "M5 11h14v10H5z",
    ],
  },
  star: {
    paths: [
      "M12 3.5l2.4 4.9 5.4.8-3.9 3.8.9 5.4L12 15.8l-4.8 2.6.9-5.4-3.9-3.8 5.4-.8L12 3.5z",
    ],
  },
};
