import type { PageData } from "@/lib/model";
export const seed = {
  label: "Studio",
  description: "An editorial one-page site for a specialist studio.",
  pages: {
    home: {
      enabled: true,
      title: "Home",
      description: "Purposeful detailing and paint care.",
      sections: {
        hero: {
          enabled: true,
          fields: {
            eyebrow: "DETAILING STUDIO / EST. WITH CARE",
            heading: "A better kind of clean.",
            body: "Expert care for the car you love to drive.",
            image: "",
            "background-color": "",
            "button-text": "Ask about availability",
            "button-link": "#contact",
          },
          styles: {},
        },
        contact: {
          enabled: true,
          fields: {
            heading: "Let's get you on the schedule.",
            body: "Send us a message with your vehicle and the service you have in mind.",
          },
          styles: {},
        },
      },
    },
  } satisfies Record<string, PageData>,
};
