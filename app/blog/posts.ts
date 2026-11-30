import type { ServiceSlug } from "../site-data";

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string;
  image: { src: string; alt: string };
  intro: string;
  sections: readonly {
    heading: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
  }[];
  relatedServices: readonly ServiceSlug[];
};

const postDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export function formatPostDate(date: string) {
  return postDateFormat.format(new Date(date));
}

export const posts: readonly BlogPost[] = [
  {
    slug: "how-often-should-men-get-a-haircut",
    title: "How Often Should Men Get a Haircut?",
    seoTitle: "How Often Should Men Get a Haircut?",
    description:
      "Haircut timing for men based on length, style, and growth speed, with realistic upkeep ranges and tips for stretching a cut between visits.",
    published: "2026-11-30",
    image: {
      src: "/images/haircut.webp",
      alt: "Back view of a short men's haircut finished with clippers",
    },
    intro:
      "Start with two to three weeks for a tight fade, three to four weeks for a short clipper cut, or four to six weeks for a longer scissor cut. Then adjust for how fast your hair grows and what starts to bother you first: the sides, the neckline, or the weight on top.",
    sections: [
      {
        heading: "Start With the Style, Not the Calendar",
        paragraphs: [
          "A tight fade that looks sharp on day one softens quickly. A scissor cut with some length holds its shape far longer. That is why two people with similar hair can need appointments three weeks apart. The style sets the clock.",
          "Notice what changes first when your cut starts to go. For most short styles it is the sides, the neckline, and the area around the ears.",
        ],
      },
      {
        heading: "Realistic Upkeep Ranges",
        paragraphs: [
          "These are approximate ranges based on how much shape your style needs to keep looking intentional. Your own hair growth, texture, and how tidy your workplace expects you to look can shift them either way.",
        ],
        bullets: [
          "Skin fades and tight low fades: roughly 2 to 3 weeks if you want the fade to stay crisp.",
          "Clipper cuts with a bit more length on top: about 3 to 4 weeks.",
          "Scissor cuts, tapered natural styles, and longer top: generally 4 to 6 weeks.",
          "Growing out a cut or moving to a longer style: often 6 to 8 weeks with occasional neckline cleanups in between.",
        ],
      },
      {
        heading: "A Practical Way to Find Your Interval",
        paragraphs: [
          "Pick one feature as your signal: the fade disappearing on the sides, the top starting to widen, or the neck feeling heavy. For two months, note the date you booked and the date you first noticed that signal. The gap between them is your honest interval.",
          "For a special event, book close to the date if you like a fade at its sharpest. Give a longer scissor cut a few days to settle if you prefer it once you've styled it yourself.",
        ],
      },
      {
        heading: "Between Visits",
        paragraphs: [
          "A quick neckline cleanup and an ear trim can stretch a haircut noticeably, especially if your hair grows fast at the back.",
          "If you are unsure which interval suits you, ask your barber at the end of the cut. They can see how the style was built and how quickly it will lose its edges.",
        ],
      },
    ],
    relatedServices: ["haircut-styling"],
  },
  {
    slug: "low-mid-high-fade-guide",
    title: "Low, Mid, or High Fade: How to Choose Your Fade",
    seoTitle: "Low vs Mid vs High Fade: Which Suits You?",
    description:
      "Low, mid, or high fade? See where each starts, how it grows out, and how to pick one that suits your face shape, hair, and routine.",
    published: "2026-11-30",
    image: {
      src: "/images/full-experience.webp",
      alt: "Side profile of a man having his fade styled",
    },
    intro:
      "Low, mid, and high describe how far up the head a fade climbs. A low fade keeps the blend near the ear, while a high fade carries it much farther up the sides. That changes the contrast with the top and how obvious the regrowth looks.",
    sections: [
      {
        heading: "What the Fade Height Means",
        paragraphs: [
          "A fade blends short hair on the sides into longer hair above it. Ask about both the height of that blend and the shortest length. A mid fade can start from bare skin or from a short clipper guard; the same height will look different with each.",
          "The top is a separate choice. Once you've picked a height, talk through how much length and texture you want to keep up there.",
        ],
      },
      {
        heading: "Low Fade",
        paragraphs: [
          "The low fade is the most forgiving option. It keeps more hair on the sides, so it looks clean but natural. If you like to go longer between visits, it is a sensible default.",
          "If you have wavy hair and want to keep some wave through the sides, a low fade can tidy the edge without cutting into most of that texture.",
        ],
      },
      {
        heading: "Mid Fade",
        paragraphs: [
          "A mid fade carries the blend farther up the side, typically around the temple. It makes the fade more visible than a low fade without clearing as much of the side as a high fade.",
          "If you're comparing reference photos, look at them from the side. You'll see how much darker hair remains above the fade and around the temple.",
        ],
      },
      {
        heading: "High Fade",
        paragraphs: [
          "A high fade takes the blend up above the temple. Less length remains on the sides, so the eye goes to the top of the haircut.",
          "A high skin fade shows regrowth quickly because the starting contrast is strong. For a softer look, ask about a longer guard at the base or move the blend lower.",
        ],
      },
      {
        heading: "Matching the Fade to Your Routine",
        paragraphs: [
          "Ask yourself how often you want to visit, how much contrast you want, and how long you want the top. An especially tight fade can show regrowth in a couple of weeks, whether it's low or high.",
          "Bring a photo if you can. Point to where the fade starts on the side, not just the overall look, so you get the result you want.",
        ],
      },
    ],
    relatedServices: ["haircut-styling", "full-experience"],
  },
  {
    slug: "how-to-ask-for-a-beard-trim",
    title: "How to Ask for the Beard Trim You Actually Want",
    seoTitle: "How to Ask for a Beard Trim You'll Like",
    description:
      "A practical guide to asking for a beard trim: how to describe length and shape, which details matter most, and how to plan your next visit.",
    published: "2026-11-30",
    image: {
      src: "/images/beard.webp",
      alt: "Barber defining a man's beard line with a razor",
    },
    intro:
      "A disappointing beard trim usually comes from a small gap in communication, not a bad barber. Words like \"short\" and \"clean up\" mean different things to different people, and once the clippers start it is hard to go back.",
    sections: [
      {
        heading: "Say the Length in Real Terms",
        paragraphs: [
          "Instead of short, medium, or long, describe the result. Say you want to take about half the length off, or keep the bulk but tidy the edges.",
          "\"I want to leave this much\" also works. Pinch a section of beard and show the barber where the new edge should sit.",
        ],
      },
      {
        heading: "Talk About Shape and Lines",
        paragraphs: [
          "Length is only half of it. The cheek line, the neckline, and how the sides are squared off change the shape at the same length. Say whether you want a natural or defined cheek line, and whether the sides should be tapered or kept full.",
          "Show your barber where you want the neckline to sit with your chin in its normal position. Ask to check it from the side before going higher, especially if you want to keep fullness underneath the jaw.",
        ],
      },
      {
        heading: "Show, Don't Just Tell",
        paragraphs: [
          "Bring two or three photos and be specific about what you like in each. Maybe the shape in one and the length in another. Naming that helps the barber know which part to copy.",
          "If you are unsure, ask to start conservative. It is easier to remove a little more than to put hair back. You can also ask for the lines to be set first so you can approve the shape before length comes off.",
        ],
      },
      {
        heading: "Plan for Growing It Out",
        paragraphs: [
          "Tell the barber if you're growing your beard out. They can clean up stray hairs without taking length off the chin. A sharply defined cheek line will usually show new stray hairs sooner than a softer edge.",
          "As a practical range, many men return every two to four weeks to keep lines tidy, while others go four to six weeks for a fuller shape. Your growth pattern decides. If you also get a haircut, mention that you want the two to work together so the transition between hair and beard stays proportionate.",
        ],
      },
    ],
    relatedServices: ["beard-grooming", "full-experience"],
  },
  {
    slug: "what-to-expect-from-a-hot-towel-shave",
    title: "What to Expect From a Hot Towel Shave",
    seoTitle: "What to Expect From a Hot Towel Shave",
    description:
      "What happens during a hot towel shave, how to prepare your face, and what your skin may feel like afterward, including upkeep tips.",
    published: "2026-11-30",
    image: {
      src: "/images/shave.webp",
      alt: "Hot towel being applied during a traditional shave",
    },
    intro:
      "A hot towel shave is a slower, more deliberate version of a regular shave. The warmth softens the beard, the handling is gentler, and the whole thing is built around comfort rather than speed.",
    sections: [
      {
        heading: "How the Shave Usually Unfolds",
        paragraphs: [
          "Most hot towel shaves follow a similar rhythm. The barber wraps your face in a warm towel to soften the hair. Then they apply hot lather and let it sit for a moment before the first pass of the razor.",
          "After the main pass, you will often get a second hot towel to soothe the skin, followed by a careful second pass on spots that need it. A cool towel or a light balm may finish the service. Steps vary by shop, but warm, shave, soothe is the core.",
        ],
      },
      {
        heading: "How to Prepare",
        paragraphs: [
          "Arrive with a reasonably clean face. A day or two of growth is fine, but avoid shaving right before your appointment, since shaving twice in one day tends to irritate skin.",
          "Before the towel goes on, point out where you usually get irritation, such as under the jaw or on the neck. Tell your barber if you've reacted to a shave cream, fragrance, or finishing balm before.",
        ],
      },
      {
        heading: "What It Feels Like",
        paragraphs: [
          "Many men describe the first towel as the most relaxing part. The warmth eases the face, and the lather feels heavier and more protective than what you get from a can. The razor can feel smoother because the hair is softer.",
          "The service is not hurried. Expect a few minutes of sitting still with a towel in place. That pause is part of the experience, so it helps to treat it as a reset rather than a wait.",
        ],
      },
      {
        heading: "After the Shave",
        paragraphs: [
          "Your barber may finish with a light balm. If you like how it feels, ask what they used. If you prefer to skip fragranced products after shaving, mention that before the service.",
          "There isn't a set rebooking schedule. How long your face feels smooth depends on how quickly your beard grows. If you're booking for an event, think about whether you prefer to be freshly shaved that day or to have a little time in between.",
        ],
      },
    ],
    relatedServices: ["hot-towel-shave", "full-experience"],
  },
];
