import type { ServiceSlug } from "../site-data";
import { beardGuides } from "./beard-guides";
import { colorTreatmentGuides } from "./color-treatment-guides";
import { cutGuides } from "./cut-guides";
import { fieldGuides } from "./field-guides";
import type { GuideTopic } from "./guide";
import { guardDiagram, necklineDiagram } from "./images";
import { waxNailGuides } from "./wax-nail-guides";

export type GuideImage = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: { label: string; href: string };
};

export type BlogPost = {
  topic: GuideTopic;
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string;
  updated?: string;
  image: GuideImage;
  intro: string;
  sections: readonly {
    heading: string;
    paragraphs: readonly string[];
    bullets?: readonly string[];
    image?: GuideImage & { width: number; height: number; caption: string };
    link?: { label: string; href: string };
  }[];
  relatedServices: readonly ServiceSlug[];
};

const postDateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

export function formatPostDate(date: string) {
  return postDateFormat.format(new Date(date));
}

export function postImagePaths(post: BlogPost) {
  return [post.image.src, ...post.sections.flatMap(({ image }) => image ? [image.src] : [])];
}

export const posts: readonly BlogPost[] = [
  ...fieldGuides,
  ...cutGuides,
  ...beardGuides,
  ...colorTreatmentGuides,
  ...waxNailGuides,
  {
    slug: "how-to-ask-for-a-curly-haircut-men",
    topic: "haircuts",
    title: "How to Ask for a Men's Curly Haircut",
    seoTitle: "How to Ask for a Men's Curly Haircut",
    description:
      "Tell your barber how much dry length to keep, where to reduce bulk, and how you style your curls at home before choosing a cut.",
    published: "2026-12-01",
    image: {
      src: "/images/full-experience.webp",
      alt: "Barber styling a client's hair in the shop",
    },
    intro:
      "For a curly haircut, describe where you want the hair to sit when it's dry rather than asking to take a fixed amount off. Curls can spring up as they dry, and the front, crown, and sides may sit differently. Show your barber the length and shape you want to keep before discussing how much to remove.",
    sections: [
      {
        heading: "Show how your curls sit on a normal day",
        paragraphs: [
          "If you usually let your hair air-dry, come in with it close to how you wear it instead of brushing the curls out just for the visit. Tell your barber if a section around the crown always sticks up or if the front shrinks more than the back. A reference photo with a similar curl pattern is more useful for judging length than one with straight hair.",
        ],
      },
      {
        heading: "Separate length from bulk",
        paragraphs: [
          "You can keep the fringe long while reducing weight at the temples. Point to the exact area that feels wide or heavy and describe where the ends should land when dry. Try saying, \"I want the front to sit above my eyebrows when dry, but I'd like the sides to feel less bulky without losing all the curl.\"",
          "If you're considering a fade, decide whether you want a clear break between short sides and a curly top or some curl left at the temples. Those are different shapes, even with the same length on top.",
        ],
      },
      {
        heading: "Ask for a finish you can repeat",
        paragraphs: [
          "Tell your barber whether you air-dry, diffuse, or style in a hurry before leaving home. Ask them to show you one step you can repeat, such as applying a small amount of product to damp hair or letting the fringe dry before moving it. Check the height and shape from the side before deciding whether to go shorter.",
        ],
      },
    ],
    relatedServices: ["haircut-styling"],
  },
  {
    slug: "hair-clipper-guard-sizes-guide",
    topic: "haircuts",
    title: "Hair Clipper Guard Sizes: What Do the Numbers Mean?",
    seoTitle: "Hair Clipper Guard Sizes and Haircut Lengths",
    description:
      "Compare #1 through #8 hair clipper guards in millimeters and inches, from a close 3 mm cut to a full inch. Learn what to ask for beyond the number.",
    published: "2026-12-01",
    updated: "2026-12-07",
    image: {
      src: "/images/haircut.webp",
      alt: "Barber using clippers at the back of a client's haircut",
    },
    intro:
      "On many US clipper sets, a #1 leaves about 3 mm, a #4 about 13 mm, and a #8 about 25 mm, or one inch. The number tells you the length of the guide, not where the clipper work stops, how the sides blend into the top, or how much scalp will show.",
    sections: [
      {
        heading: "Clipper guard sizes in millimeters and inches",
        paragraphs: [
          "These are typical guide lengths, not exact measurements after a cut. Check the guard itself when comparing clippers from different brands.",
        ],
        bullets: [
          "#1: about 1/8 inch (3 mm).",
          "#2: about 1/4 inch (6 mm).",
          "#3: about 3/8 inch (10 mm).",
          "#4: about 1/2 inch (13 mm).",
          "#5: about 5/8 inch (16 mm).",
          "#6: about 3/4 inch (19 mm).",
          "#7: about 7/8 inch (22 mm).",
          "#8: about 1 inch (25 mm).",
        ],
        image: { ...guardDiagram, caption: "The bars compare lengths, not how much scalp will show. Use the millimeter marking on your own guard if it differs from the chart." },
      },
      {
        heading: "Why the same guard can look different",
        paragraphs: [
          "A barber can open or close the clipper lever to adjust the cut with the same guard. Going against the direction the hair grows generally lifts more hair into the clipper than working with the grain. Hair density and the contrast between your scalp and hair also affect how close the finished cut looks.",
          "No guard doesn't automatically mean a skin fade. A bare clipper blade typically leaves some stubble, while a closer finish may use a different tool. If you want to avoid going down to skin, say so before the cut starts.",
        ],
      },
      {
        heading: "How to use a guard number at your appointment",
        paragraphs: [
          "If you liked a #2 last time, say where it was used. A #2 all the way up the sides leaves a different outline than a #2 just at the base of a fade. If you're not sure where to start, show a side photo, explain how much scalp you're comfortable seeing, and ask to begin with a longer guard. At the end, have your barber note the shortest guard and where the blend stopped.",
        ],
      },
    ],
    relatedServices: ["haircut-styling"],
  },
  {
    slug: "how-to-maintain-beard-neckline",
    topic: "beard-shaves",
    title: "How to Maintain Your Beard Neckline Between Trims",
    seoTitle: "How to Maintain a Beard Neckline Between Trims",
    description:
      "Keep your beard neckline tidy without cutting it too high. Learn how to follow your existing line and preserve fullness under the jaw.",
    published: "2026-12-01",
    updated: "2026-12-07",
    image: {
      src: "/images/beard.webp",
      alt: "Barber defining the edge of a client's beard",
    },
    intro:
      "If you already like your beard shape, a neckline cleanup should follow the line you have, not move it higher. Look straight ahead in the mirror to find the existing edge, then remove only the obvious growth below it. Leave the denser hair under the jaw alone unless you intend to reshape the beard.",
    sections: [
      {
        heading: "Find the edge before you trim",
        paragraphs: [
          "Comb dry beard hair into its usual position and look at it in good light. Check the line from both sides with a second mirror or a phone camera. A neckline can seem lower when you tip your head back, so bring your chin back to its normal position before deciding what needs to come off.",
          "If the old edge has completely grown in, don't guess by following the jawbone. The right curve depends on your beard length and the shape you want. For a fuller beard, leaving more hair under the jaw usually gives the chin a stronger outline.",
        ],
        image: { ...necklineDiagram, caption: "If the line has crept up, leave the dotted strip alone while it grows back. Tidying below the line is different from raising it." },
        link: { href: "/blog/beard-neckline-trimmed-too-high", label: "How to grow back a neckline that's already too high" },
      },
      {
        heading: "Work from below the line",
        paragraphs: [
          "Start with the stray growth farthest from the beard and work toward the existing edge in small passes. Stop as soon as the line reads clean from a normal distance. Check both profiles once more rather than trimming one side repeatedly to match the other; that's an easy way to push the whole line up.",
        ],
      },
      {
        heading: "Keep a reference after your next trim",
        paragraphs: [
          "Take front and side photos just after a trim you like, with your head level. Use them to check where the line sits near the corners of your jaw and how much hair stays underneath. If you're growing the beard longer or want to change the shape, ask your barber which area to leave alone until the next visit.",
        ],
      },
    ],
    relatedServices: ["beard-grooming"],
  },
  {
    slug: "taper-vs-fade-haircut",
    topic: "haircuts",
    title: "Taper vs. Fade: What's the Difference?",
    seoTitle: "Taper vs. Fade Haircuts: What to Ask For",
    description:
      "Compare a classic taper, a taper fade, and a full fade, with examples of what to ask your barber for if you want a natural or higher-contrast finish.",
    published: "2026-12-01",
    image: {
      src: "/images/haircut.webp",
      alt: "Barber using clippers on the back of a short haircut",
    },
    intro:
      "A classic taper usually takes length off at the sideburns and nape while leaving most of the sides intact. A full fade blends short hair into longer hair across a wider part of the sides and back. Shops don't always use these terms the same way, so describe where you want the shortest hair and how much of the side you want to keep.",
    sections: [
      {
        heading: "When to choose a classic taper",
        paragraphs: [
          "Ask for a classic taper if you want a cleaner outline without losing the fullness above your ears. It works with a side part, a brushed-back style, or waves you want to keep around the temples. At the nape, the gradual blend can soften the outline as it grows, especially if you prefer not to have a hard line across the back.",
          "Try: \"Keep the sides full enough to lay flat, and taper just the sideburns and neckline. I don't want bare skin.\"",
        ],
      },
      {
        heading: "When to choose a full fade",
        paragraphs: [
          "Choose a fade if you want the short-to-long transition to be a more visible part of the haircut. Fade height describes how far up the sides the blend goes. It doesn't tell your barber how short to start, so make that a separate decision. You can ask for a low fade that starts with a short guard rather than skin.",
          "Try: \"I want the blend to wrap around the sides and back, but keep the darkest part of the sides above my ears. Leave a little stubble at the base.\"",
        ],
      },
      {
        heading: "Where a taper fade fits",
        paragraphs: [
          "A taper fade generally puts a closer blend in a small area around the sideburns and nape rather than wrapping it all the way around the sides. It's a middle ground if you like the contrast of a fade at the edges but want to preserve the shape of the sides. Bring side and back reference photos, and point to the areas you want to stay dark or full.",
        ],
      },
    ],
    relatedServices: ["haircut-styling"],
  },
  {
    slug: "gray-blending-vs-full-coverage-men",
    topic: "color",
    title: "Gray Blending vs. Full Coverage for Men's Hair",
    seoTitle: "Gray Blending vs. Full Coverage for Men",
    description:
      "Decide between softening gray hair and covering it more fully. Learn how regrowth, hair length, and past dye affect your color consultation.",
    published: "2026-12-01",
    image: {
      src: "/images/color.webp",
      alt: "Color foils in a client's hair during a salon appointment",
    },
    intro:
      "Gray blending softens the contrast between gray strands and your darker hair while leaving some gray visible. Full coverage aims for a more uniform result. Decide first whether you want people to notice less gray or whether you want most of it covered. That answer helps narrow down both the color approach and the upkeep.",
    sections: [
      {
        heading: "Gray blending keeps some contrast",
        paragraphs: [
          "If you like the salt-and-pepper effect but want it to read a little darker, tell your colorist where you'd like to keep visible gray. For instance, you might want to soften the temples while keeping the lighter streak at the front. Ask what will happen as the color fades or as new growth comes in; leaving some gray visible can make the change at the roots less obvious.",
        ],
      },
      {
        heading: "Full coverage changes the upkeep",
        paragraphs: [
          "A more uniform result can make gray regrowth easier to see, particularly along a part or the hairline. Short cuts add another consideration: frequent trims may remove colored ends quickly, especially on the sides. Ask how the color is likely to look after your next haircut before settling on a maintenance plan.",
        ],
      },
      {
        heading: "What to bring to a color consultation",
        paragraphs: [
          "Bring a reference photo taken in daylight if you can. A photo of your own hair before it turned gray can help show the shade you remember, but you don't have to match it. Say where the gray stands out to you and how often you're willing to come back.",
        ],
        bullets: [
          "Mention any recent box dye, salon color, or lightener, even if it has mostly grown out.",
          "Bring up any previous reaction to hair dye before scheduling and ask about patch-test requirements.",
          "Ask how your first color service should fit with your usual haircut schedule.",
        ],
      },
    ],
    relatedServices: ["color-highlights"],
  },
  {
    slug: "first-mens-facial-what-to-expect",
    topic: "treatments",
    title: "What to Expect From Your First Men's Facial",
    seoTitle: "First Men's Facial: What to Expect",
    description:
      "Learn what to ask before your first men's facial, how to plan around shaving, and what to tell the shop about products you use at home.",
    published: "2026-12-01",
    image: {
      src: "/images/facial.webp",
      alt: "Grooming professional applying a facial mask with a brush",
    },
    intro:
      "A first facial starts with figuring out which products and steps suit you. You don't need an elaborate skincare routine or a clean shave to start that conversation. Tell the shop if your skin feels dry or easily irritated, which products you already use, and whether you're planning a shave around the same time.",
    sections: [
      {
        heading: "Ask what's included before booking",
        paragraphs: [
          "A facial may include cleansing, a mask, and a finishing moisturizer, but the steps depend on the service. Ask what will be applied and how long the appointment usually takes. If you have a beard, ask whether the treatment will focus on exposed areas such as the forehead and cheeks. You don't need to change your beard just for the appointment.",
        ],
      },
      {
        heading: "Plan around shaving and sensitive areas",
        paragraphs: [
          "If shaving leaves your neck feeling tender, ask about timing before pairing a facial and shave in one visit. Mention recent razor irritation, sunburn, or any skin treatment. If you use exfoliants or other active products at home, name them so the provider can tell you which steps are appropriate or whether to reschedule.",
        ],
      },
      {
        heading: "Keep the follow-up simple",
        paragraphs: [
          "Before you leave, ask what was used and whether to change anything about your usual routine that evening. If you try a new product at home later, introduce it on its own rather than replacing everything at once. That makes it easier to tell what agrees with your skin. You don't need to buy a whole routine to make use of the visit.",
        ],
      },
    ],
    relatedServices: ["facial-treatments"],
  },
  {
    slug: "when-to-get-haircut-before-wedding",
    topic: "haircuts",
    title: "When Should You Get a Haircut Before Your Wedding?",
    seoTitle: "When to Get a Haircut Before Your Wedding",
    description:
      "Plan your wedding haircut, beard trim, or shave around photos and travel, with timing tips for tight fades, scissor cuts, and new styles.",
    published: "2026-12-01",
    image: {
      src: "/images/full-experience.webp",
      alt: "Barber styling a client's short haircut",
    },
    intro:
      "For a haircut you already know, a few days before the wedding is a useful starting point. Book closer to the event if you want a tight fade at its crispest, or allow several days if you prefer a scissor cut after you've washed and styled it yourself. Count backward from the first day you'll be photographed, not just the ceremony.",
    sections: [
      {
        heading: "Test any big change in advance",
        paragraphs: [
          "Try a new style several weeks out, ideally one normal haircut cycle before the wedding. Take a photo after the cut and another the following week. You might discover that you like the shape best after two washes, or that you prefer the top slightly longer than your original reference. Bring those photos to your final appointment so the barber knows exactly what to repeat or adjust.",
        ],
      },
      {
        heading: "Make a separate decision about facial hair",
        paragraphs: [
          "If you're keeping your beard, ask for the sideburns and beard to be shaped together. Mention which areas you want left full, especially if you've grown the beard out for the occasion. If you want a clean shave, time it based on when you usually see stubble and how your skin typically looks after shaving. A hot towel treatment isn't the same as a clean shave, so confirm the service you book.",
        ],
      },
      {
        heading: "Build in a buffer for photos and travel",
        paragraphs: [
          "A Friday rehearsal dinner or early Saturday photos can make a Thursday appointment more convenient than a wedding-morning visit. Leave enough time to practice the finish yourself. Ask your barber whether to apply product to damp or dry hair, then take a quick front and side photo in daylight to check that it looks the way you want.",
        ],
      },
    ],
    relatedServices: ["full-experience", "beard-grooming", "hot-towel-shave"],
  },
  {
    slug: "hair-clay-pomade-or-cream",
    topic: "haircuts",
    title: "Hair Clay, Pomade, or Cream: Which Should You Use?",
    seoTitle: "Hair Clay vs. Pomade vs. Styling Cream",
    description:
      "Pick a men's styling product by finish and hold. Compare hair clay, pomade, and styling cream, then learn how to apply each without overdoing it.",
    published: "2026-12-01",
    image: {
      src: "/images/full-experience.webp",
      alt: "Barber finishing a client's hairstyle",
    },
    intro:
      "Start with the finish you want. Clay is a good starting point for a matte, textured crop. Pomade suits a side part or brushed-back style where you want a smoother finish. Styling cream makes sense when you want your hair to move and mainly need to guide loose strands. The label is a starting point: hold and shine vary by formula.",
    sections: [
      {
        heading: "Clay for separation and a matte finish",
        paragraphs: [
          "Use clay when you want to see individual pieces in a crop or add grip to hair that tends to fall flat. Rub a small amount between your palms until it spreads easily, then work it through mostly dry hair. Start toward the back and use what's left on your hands at the fringe so the front doesn't clump. If it feels too stiff, try less product before switching formulas.",
        ],
      },
      {
        heading: "Pomade for a combed shape",
        paragraphs: [
          "Try pomade for a neat part or a slicker shape. Check the label for shine: not all pomades deliver the same finish. A water-based version is a reasonable option if ease of rinsing matters to you. Shape the part first, then smooth the sides and use a comb to distribute the product instead of adding another scoop right away.",
        ],
      },
      {
        heading: "Styling cream for softer movement",
        paragraphs: [
          "Cream is useful for loose styles and waves that look better with some movement. Follow the product directions and start with a small amount through the mid-lengths and ends. If your hair looks good for an hour and then collapses, the style might need a different drying technique or a little more hold rather than a larger amount of cream.",
          "At your next cut, ask your barber to show you how much product they use and where they start applying it. That demo is more useful than the product name alone.",
        ],
      },
    ],
    relatedServices: ["haircut-styling"],
  },
  {
    slug: "how-often-should-men-get-a-haircut",
    topic: "haircuts",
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
    topic: "haircuts",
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
    topic: "beard-shaves",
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
    topic: "beard-shaves",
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
