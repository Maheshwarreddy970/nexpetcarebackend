import type { PageData, SectionData } from "@/lib/model";

const section = (
  fields: Record<string, string>,
  enabled = true,
): SectionData => ({ fields, enabled, styles: {} });
export const seed = {
  label: "Classic",
  description: "A bold, full-service detailing site for independent shops.",
  pages: {
    home: {
      enabled: true,
      title: "Home",
      description: "Professional detailing and paint protection.",
      sections: {
        hero: section({
          eyebrow: "INDEPENDENT AUTO DETAILING",
          heading: "Clean is only the beginning.",
          body: "Make your daily drive feel new again. Careful hands, honest advice, and a finish worth showing off.",
          image: "",
          "button-text": "Explore services",
          "button-link": "/services",
          "background-color": "",
        }),
        services: section({
          heading: "Detailing that fits your drive",
          body: "Deep interior cleaning, exterior correction, and long-lasting protection. Get the package that fits how you use your car.",
          "button-text": "View services",
          "button-link": "/services",
        }),
        story: section({
          heading: "A small shop that sweats the details.",
          body: "From the first rinse to the last inspection, your vehicle gets the same care we give our own.",
          image: "",
        }),
        contact: section(
          {
            heading: "Ready for a fresh start?",
            body: "Tell us what you drive and what you want to improve.",
            "button-text": "Get in touch",
            "button-link": "/contact",
          },
          false,
        ),
      },
    },
    about: {
      enabled: true,
      title: "About",
      description: "Get to know the people behind the finish.",
      sections: {
        intro: section({
          heading: "Care in every detail.",
          body: "We built our shop around one idea: your vehicle deserves better than a rushed wash. We take the time to get it right.",
          image: "",
        }),
      },
    },
    services: {
      enabled: true,
      title: "Services",
      description: "Interior detailing, paint correction and protection.",
      sections: {
        intro: section({
          heading: "Good work. Clear options.",
          body: "Start with the package that suits your car and your routine.",
        }),
        interior: section({
          heading: "Interior Detail",
          body: "A deep clean for seats, carpets, panels and the places a quick vacuum always misses.",
        }),
        exterior: section({
          heading: "Exterior Detail",
          body: "A thorough wash and decontamination, with paint correction available by assessment.",
        }),
        protection: section({
          heading: "Paint Protection",
          body: "Longer-lasting protection with the right prep and aftercare for your finish.",
        }),
      },
    },
    contact: {
      enabled: false,
      title: "Contact",
      description: "Ask a question or request a detailing quote.",
      sections: {
        intro: section({
          heading: "Let's talk about your vehicle.",
          body: "Share your make, model, and what you'd like us to work on.",
        }),
      },
    },
  } satisfies Record<string, PageData>,
};
