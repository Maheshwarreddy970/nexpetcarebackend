import type { PageData } from "@/lib/model";
const section = (fields: Record<string, string>) => ({
  enabled: true,
  fields,
  styles: {},
});
export const seed = {
  label: "Alpine",
  description:
    "A photographic travel journal for small groups and independent guides.",
  pages: {
    home: {
      enabled: true,
      title: "Home",
      description: "Walk the high trails with a local guide.",
      sections: {
        hero: section({
          eyebrow: "Independent travel guides",
          heading: "Into the wild.",
          body: "Slow journeys through the world’s most remarkable landscapes.",
          image: "",
          "button-text": "Explore trips",
          "button-link": "#trips",
        }),
        trips: section({
          heading: "The alpine lakes",
          body: "Follow the forest trails to a glacial lake. Our guides share the quieter paths and the best places to stop along the way.",
          image: "",
        }),
        journal: section({
          heading: "A different pace",
          body: "Small groups leave more time for long lunches, early starts and unplanned detours.",
          image: "",
        }),
        contact: section({
          heading: "Plan your trip",
          body: "Get in touch for departure dates and private walks.",
        }),
      },
    },
  } satisfies Record<string, PageData>,
};
