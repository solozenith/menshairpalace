import type { ServiceSlug } from "../site-data";
import type { BlogPost } from "./posts";

export const bookingMenu = "https://menshairpalace.bookedby.com/store/7574a325-0c4d-11f1-b290-0affde95d7ff/services?sortType%3DDefault";

const storefrontImage = {
  src: "/images/storefront.webp",
  alt: "Men's Hair Palace storefront in Camp Hill",
  width: 2560,
  height: 1920,
};

export const guideTopics = {
  haircuts: {
    label: "Haircuts & styling",
    image: { src: "/images/haircut.webp", alt: "Barber using clippers on a short haircut" },
    services: ["haircut-styling"],
  },
  "beard-shaves": {
    label: "Beards & shaves",
    image: { src: "/images/beard.webp", alt: "Barber defining the edge of a client's beard" },
    services: ["beard-grooming", "hot-towel-shave"],
  },
  color: {
    label: "Hair & beard color",
    image: { src: "/images/color.webp", alt: "Color foils in a client's hair" },
    services: ["color-highlights"],
  },
  treatments: {
    label: "Face & scalp treatments",
    image: storefrontImage,
    services: ["facial-treatments"],
  },
  waxing: {
    label: "Waxing & cleanup",
    image: storefrontImage,
    services: [],
  },
  nails: {
    label: "Pedicures & foot care",
    image: storefrontImage,
    services: [],
  },
} satisfies Record<string, { label: string; image: BlogPost["image"]; services: readonly ServiceSlug[] }>;

export type GuideTopic = keyof typeof guideTopics;

type GuideContent = Pick<BlogPost, "slug" | "title" | "description" | "intro" | "sections"> &
  Partial<Pick<BlogPost, "seoTitle" | "image" | "relatedServices">>;

export function makeGuide(topic: GuideTopic, content: GuideContent): BlogPost {
  const defaults = guideTopics[topic];
  return {
    ...content,
    topic,
    published: "2026-12-01",
    seoTitle: content.seoTitle ?? content.title,
    image: content.image ?? defaults.image,
    relatedServices: content.relatedServices ?? defaults.services,
  };
}
