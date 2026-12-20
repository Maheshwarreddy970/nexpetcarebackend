import type { PageData } from "@/lib/model";

const block = (fields: Record<string, string>, enabled = true) => ({
  enabled,
  fields,
  styles: {},
});
export const seed = {
  label: "Craft",
  description:
    "An architectural portfolio for custom decks, patios and outdoor kitchens.",
  pages: {
    home: {
      enabled: true,
      title: "Home",
      description: "Custom outdoor spaces shaped around the way you live.",
      sections: {
        hero: block({
          eyebrow: "DESIGN / BUILD / OUTDOORS",
          heading: "Make more of the outdoors.",
          body: "Thoughtfully built decks, covered patios and outdoor kitchens for the way you actually spend time outside.",
          image: "",
          "button-text": "Explore our work",
          "button-link": "/projects",
          "background-color": "",
        }),
        projects: block({
          heading: "Built for real life.",
          body: "Room for quiet mornings, long dinners, and one more seat at the table. See what a few well-chosen materials can do.",
          image: "",
          "button-text": "View projects",
          "button-link": "/projects",
        }),
        estimate: block({
          heading: "Have a space in mind?",
          body: "Tell us what you’re picturing, where the project is, and when you’d like to get started.",
          "button-text": "Request an estimate",
          "button-link": "/contact",
        }),
      },
    },
    projects: {
      enabled: true,
      title: "Projects",
      description: "Explore decks, covered patios and outdoor kitchens.",
      sections: {
        intro: block({
          heading: "Spaces shaped around you.",
          body: "Three ways to turn an underused backyard into your favorite room.",
        }),
        decks: block({
          heading: "Custom decks",
          body: "A simple, grounded space for meals, coffee, and a little breathing room.",
          image: "",
        }),
        patios: block({
          heading: "Covered patios and pergolas",
          body: "Shelter and shade without losing the feeling of being outdoors.",
          image: "",
        }),
        kitchens: block({
          heading: "Outdoor kitchens",
          body: "Practical cooking spaces with materials chosen to stand up to the seasons.",
          image: "",
        }),
      },
    },
    contact: {
      enabled: true,
      title: "Contact",
      description: "Talk to us about your outdoor living project.",
      sections: {
        intro: block({
          heading: "Let’s talk about your project.",
          body: "Share your city, a rough timeline, and your goals for the space. We’ll help you figure out the next step.",
        }),
      },
    },
  } satisfies Record<string, PageData>,
};
