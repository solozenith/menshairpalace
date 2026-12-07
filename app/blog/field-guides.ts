import { shop } from "../site-data";
import { makeGuide } from "./guide";
import { buzzCrewDiagram, entranceImage, finishedTaperImage, mustacheDiagram, necklineDiagram, shelfImage, styledSideImage, stylistImage } from "./images";

export const fieldGuides = [
  makeGuide("haircuts", {
    slug: "grow-out-buzz-cut-into-crew-cut",
    title: "How to Grow Out a Buzz Cut Into a Crew Cut",
    description: "Keep the length that turns a buzz into a crew cut. Learn when to tidy the sides, what to leave at the crown, and how to tell when the front is ready.",
    published: "2026-12-07",
    image: finishedTaperImage,
    intro: "The part of a buzz cut that needs a head start is the front. A crew cut has a little more height there than at the crown. If you keep running the same guard over your whole head, the front never gets ahead. You can still have the edges tidied while you wait.",
    sections: [
      {
        heading: "For the first trim, leave the top alone",
        paragraphs: [
          "Look at your cut in profile. If the top still looks like one even layer of bristles, a cleanup around the ears and nape can be enough for now. Ask the barber not to carry the clippers over the round of your head. That corner is where the short side will eventually meet the longer top.",
          "A cowlick at the crown may stand up before the front is long enough to style. Show the barber the swirl before it gets wet. Cutting it down every time it sticks up can leave a noticeable short patch behind the new top.",
        ],
        image: { ...buzzCrewDiagram, caption: "To move from left to right, the fringe needs to grow. The hair around the ears can stay short." },
      },
      {
        heading: "Watch the fringe, not the calendar",
        paragraphs: [
          "After a wash, brush the dry front up with your fingertips. When the tips will lean in a direction rather than spring straight back, you have some length to shape. A very close buzz takes longer to reach that point than one that started with a half inch on top.",
          "Try this in the chair: 'I want a short crew cut eventually. Keep what I've grown at the front, taper the sides, and blend toward the crown without taking the whole top down to match.' A side-view photo shows that slope better than a picture taken straight on.",
        ],
        link: { href: "/blog/crew-cut-vs-buzz-cut", label: "Compare the finished crew cut and buzz cut" },
      },
      {
        heading: "Give the new shape a wash at home",
        paragraphs: [
          "Dry the front up once and forward once. If you like both, you have enough length; ask to keep it next time. If the front only stands up with a lot of paste, let it grow through another side trim before asking for a taller crew. A skin fade isn't required at any stage.",
        ],
      },
    ],
  }),
  makeGuide("haircuts", {
    slug: "hair-sticks-out-at-sides-after-haircut",
    title: "Why Does My Hair Stick Out at the Sides After a Haircut?",
    seoTitle: "Hair Sticking Out at the Sides After a Cut?",
    description: "If your haircut looks narrow when styled but wide once it dries, the fix may be more length, not less. Here's how to tell your barber where it sticks out.",
    published: "2026-12-07",
    intro: "A short strand that grows straight out above the ear may need a little weight to bend down. That's different from a shelf of longer hair hanging over a close fade. Both can make a haircut look wide from the front, but asking for 'shorter sides' can fix one and make the other more obvious.",
    sections: [
      {
        heading: "Find the spot before you put product in",
        paragraphs: [
          "Wash and dry your hair as you usually do. Lift the hair just above the widest spot with a comb. If the width disappears when you lift the longer top away, you're looking at an overhang. If short hairs underneath still point out toward the comb, it's the direction of growth at the side itself. Check both sides; they don't have to grow alike.",
        ],
      },
      {
        heading: "Choose whether you want the side close or full",
        paragraphs: [
          "For an overhang, point to the ledge and ask for the join between top and side to be softened. You can keep your fringe and the height on top. For a patch of outward-growing hair, ask the barber to show you where a closer cut would end. If you dislike seeing scalp there, growing it long enough to lie down may suit you better than a higher fade.",
          "Wear your glasses for the last check if you usually wear them. Hair pushed up by the arms of your frames can look fine until you put them back on. That's a small area to adjust, not necessarily a reason to shorten the whole side.",
        ],
        image: { ...finishedTaperImage, caption: "From behind, you can see where the longer hair meets the close-cut sides. Take a picture from this angle if your cut starts to look wide as it grows." },
        link: { href: "/blog/taper-vs-fade-haircut", label: "See how much of the side a taper or fade removes" },
      },
      {
        heading: "Bring two pictures of the same cut",
        paragraphs: [
          "Take one photo when the sides are sticking out and another after you've styled them the way you like. 'I like the second shape, but I don't want to blow-dry the sides every morning' tells the barber more than a guard number. If you don't mind the minute of styling, keeping the length may be the right decision after all.",
        ],
      },
    ],
  }),
  makeGuide("haircuts", {
    slug: "style-fine-straight-hair-without-flattening-it",
    title: "How to Style Fine, Straight Hair Without Flattening It",
    seoTitle: "How to Style Fine, Straight Hair for Lift",
    description: "Get lift in fine, straight hair before adding product. Try a dry-hair test to tell whether the problem is the weight of your finish or the cut itself.",
    published: "2026-12-07",
    image: styledSideImage,
    intro: "If the front looks full after a shower but separates into flat strips the moment you comb in pomade, try one morning without the pomade. Fine strands can hold a shape on their own yet clump together under a coating of product. Dry the hair into place first so you can see how much hold you actually need.",
    sections: [
      {
        heading: "Set the direction while the roots are damp",
        paragraphs: [
          "Blot rather than rub. Lift the front with your fingers and direct a dryer on low heat toward the roots, keeping it moving. For a side sweep, briefly lift the hair away from its usual part, then let it settle back across. Stop once the roots are dry. If you air-dry, place the part while damp and avoid pressing it down under a cap until dry.",
        ],
      },
      {
        heading: "Try product on just half the front",
        paragraphs: [
          "Spread a dab of a light, low-shine product so thinly across your fingertips that you can hardly see it. Touch it to the ends on one side only. Step back from the mirror: did that side keep the lift, or did the pieces stick together and expose more scalp? If the bare side looks better, use less or leave the front alone. A heavier clay isn't necessarily better just because the label says matte.",
        ],
        image: { ...shelfImage, caption: "At the shop, ask to feel how much product your barber used. The amount matters as much as the name on the jar." },
        link: { href: "/blog/hair-clay-pomade-or-cream", label: "Compare the hold and finish of clay, pomade, and cream" },
      },
      {
        heading: "When the cut is doing the flattening",
        paragraphs: [
          "If the bare front also falls as soon as it dries, lift the last bit of length and fold it under with your fingers. Does the shorter outline already sit better? Show your barber that point. Ask to keep enough fringe to sweep across without leaving so much weight that it hangs straight down. If the ends already look wispy, taking bulk out with thinning shears isn't the same as shortening them.",
        ],
        link: { href: "/blog/haircuts-for-fine-hair-men", label: "Explore cut shapes that suit fine hair" },
      },
    ],
  }),
  makeGuide("haircuts", {
    slug: "walk-in-or-book-haircut-camp-hill-pa",
    title: "Walk In or Book? Planning a Men's Haircut in Camp Hill",
    seoTitle: "Walk-In Haircuts in Camp Hill, PA: When to Book",
    description: "Walk-ins are welcome at Men's Hair Palace in Camp Hill. Here's when to reserve a time, what to select for beard work, and what to check before driving over.",
    published: "2026-12-07",
    image: stylistImage,
    intro: "If your afternoon is flexible and you just need a haircut, you're welcome to walk into Men's Hair Palace. If you need to be back at work by a certain time, book instead. An open shop and an open chair aren't the same thing, especially if you also want your beard shaped.",
    sections: [
      {
        heading: "Match the booking to what's coming off",
        paragraphs: [
          "Choose Haircut if you want the hair on your head cut, whether it's a short clipper cut or a longer scissor trim. If you want the sides blended into your beard, say whether the barber should stop at the sideburns or take length off the beard, too. The booking menu lists Beard trim separately.",
          "Only want the hairs above your cheek line cleaned up? Look for Upper Beard Line Up. For just the area around your mouth, look for Goatee/mustache trim. Naming the smaller job lets the desk help you choose a slot without assuming you want the whole beard shortened.",
        ],
        link: { href: "/blog/beard-trim-vs-shape-up-difference", label: "Decide between a beard trim and a shape-up" },
      },
      {
        heading: "Call before making a special trip",
        paragraphs: [
          "For a same-day opening, tell the front desk the service and the time you actually have: 'I can get there at lunch and need a haircut and a beard trim. Is there time for both?' If you're adding highlights or planning for a wedding, reserve ahead rather than counting on an opening long enough for the extra work.",
        ],
        link: { href: shop.phones.frontDesk.href, label: `Call the front desk at ${shop.phones.frontDesk.number}` },
      },
      {
        heading: "Find the right storefront",
        paragraphs: [
          `The shop is at ${shop.street}, ${shop.city}. Check the map and today's hours before setting out. If you're bringing a haircut photo, save a side view as well as the front; it helps explain where you want the short sides to stop.`,
        ],
        image: { ...entranceImage, caption: "Look for the black Grooming for Guys awning over the entrance on North Saint Johns Church Road." },
        link: { href: "/location", label: "See the Camp Hill map, directions, and shop hours" },
      },
    ],
    relatedServices: ["haircut-styling", "beard-grooming"],
  }),
  makeGuide("beard-shaves", {
    slug: "should-mustache-be-shorter-than-beard",
    title: "Should Your Mustache Be Shorter Than Your Beard?",
    description: "Compare a short mustache over a full beard, matched lengths, and a longer mustache over stubble. Lip clearance and mustache thickness are separate choices.",
    published: "2026-12-07",
    intro: "No. A mustache can be shorter than the beard, blend into it, or stand out over stubble. First decide what's bothering you. If hair catches on your coffee cup but you like the way your mustache looks, the problem is the bottom edge, not the thickness of the whole mustache.",
    sections: [
      {
        heading: "A shorter mustache with a full beard",
        paragraphs: [
          "Choose this if you want the chin to carry the shape or don't want to sweep hair away from your mouth when you eat. Comb the mustache down and look at it with your mouth relaxed. Ask for the hairs crossing the lip to be trimmed first. Check in the mirror before asking for bulk to come off above that edge; you may already have the result you wanted.",
        ],
        link: { href: "/blog/mustache-trim-with-beard", label: "See how a lip-line trim works" },
      },
      {
        heading: "A mustache that blends into the beard",
        paragraphs: [
          "Matched doesn't have to mean the same guard everywhere. A dense mustache can look darker than sparse cheeks even at the same length. Look at the corners of the mouth: if you want an unbroken outline there, ask to keep the connectors and blend the ends into the beard. Don't ask for a gap unless you want to see skin.",
        ],
        image: { ...mustacheDiagram, caption: "The beard draws the eye on the left. On the right, short stubble makes the mustache stand out without changing its color." },
      },
      {
        heading: "A longer mustache over short stubble",
        paragraphs: [
          "This is often called a beardstache: the mustache is the fullest part, with a short beard behind it rather than a clean-shaven face. If you're starting with a full beard, comb the mustache out of the way and ask to see the beard shortened first. The mustache may look substantial without losing a single hair from it.",
          "For a side sweep, keep the ends long enough to reach the corners when combed sideways. Try: 'Short stubble on the cheeks and chin, leave the ends of the mustache alone, and clear only the hairs that fall straight into my mouth.' That's much clearer than choosing one trimmer number for your whole face.",
        ],
      },
    ],
    relatedServices: ["beard-grooming"],
  }),
  makeGuide("beard-shaves", {
    slug: "beard-neckline-trimmed-too-high",
    title: "Trimmed Your Beard Neckline Too High? Here's What to Leave Alone",
    seoTitle: "Beard Neckline Too High? How to Grow It Back",
    description: "If a neckline trim left a bare strip under your jaw, let the missing band fill in without chasing it higher. Here's how to keep the rest of the beard tidy.",
    published: "2026-12-07",
    intro: "Put the trimmer down before matching the other side. A notch under one jaw is easier to grow back than a high line shaved from ear to ear. Look at your profile with your chin level: the patch that shows from across the room matters more than the one you can only see with your head tipped back.",
    sections: [
      {
        heading: "Let a strip grow below the old edge",
        paragraphs: [
          "Leave the area between the high edge and the lower curve you want untouched. New stubble will look like a separate band at first, especially below a long, dark beard. Shaving that band off whenever it becomes visible restarts the wait. A side photo from a trim you liked makes a better guide than a fixed number of fingers above your collar.",
        ],
        image: { ...necklineDiagram, caption: "The dotted area is the hair to keep, not a second line to shave. The lower edge will sit in a different place on each neck." },
      },
      {
        heading: "Keep the parts you already like",
        paragraphs: [
          "You can still clear the lip or tidy the cheek if that's part of your routine. Comb the hair beneath your chin down as you wear it, rather than lifting it and cutting everything that hangs below the jaw. That overhang helps cover the difference while the shorter area catches up. If the mistake is only on one side, leave the good side where it is.",
        ],
      },
      {
        heading: "Ask for a blend, not a fresh line in the same spot",
        paragraphs: [
          "Once there's enough new growth to comb, show your barber the gap between the two lengths. Ask whether the longer hair just above it can be softened into the shorter band without losing the chin. A stubble beard needs less regrowth for the two areas to match than a full beard does; book around what you can see, not a promised number of days.",
          "Before leaving, take a side picture with your head upright. Next time you tidy up, use it to find the lower edge instead of following the shadow right under your jaw.",
        ],
        link: { href: "/blog/how-to-maintain-beard-neckline", label: "Maintain the new neckline once it has filled in" },
      },
    ],
    relatedServices: ["beard-grooming"],
  }),
  makeGuide("color", {
    slug: "highlights-on-a-buzz-cut",
    title: "Can You Get Highlights on a Buzz Cut?",
    description: "See why a close buzz and a longer crew cut take color differently, when individual highlights can show, and how to plan the next cut before you lighten.",
    published: "2026-12-07",
    intro: "Sometimes, but a very close buzz may be too short to separate into highlights. Highlights leave natural hair between lighter pieces. If the photo you like shows the same blond shade from ear to ear, you're probably looking at all-over lightening, not highlights. Bring that picture before choosing a color service.",
    sections: [
      {
        heading: "Look at the hair that will be left after the cut",
        paragraphs: [
          "A #2 buzz leaves roughly a quarter inch on many clipper sets. At that length there isn't much strand to isolate, and the next pass with the same guard can take most of the lightened ends off. A crew cut with a longer front gives a colorist more room to place a few distinct lighter pieces. There isn't one minimum guard number: the provider needs to see the length and density you're keeping.",
        ],
        image: { ...finishedTaperImage, caption: "Notice how much longer the crown is than the nape. On a tapered cut, point to the area that's keeping its length before discussing color placement." },
        link: { href: "/blog/hair-clipper-guard-sizes-guide", label: "Check what your guard leaves in millimeters" },
      },
      {
        heading: "Decide where you want to see contrast",
        paragraphs: [
          "For a bright front with dark sides, point to the sections that should stay natural. For an even light buzz, ask about an all-over color consultation rather than booking foils and hoping for the same effect. Tell the colorist about previous dye or lightener, even if your hair is short, and flag any scalp irritation or prior reaction before booking.",
        ],
      },
      {
        heading: "Plan backward from your next buzz",
        paragraphs: [
          "If you usually take the whole top back down every couple of weeks, say so. Ask how much color will remain after that cut and whether waiting for more length, or keeping just the front longer, would make the visit worthwhile. If you're about to go from a longer style to a buzz, agree on the finished length before the color goes on. That keeps the brightest part from landing on the floor.",
        ],
        link: { href: "/blog/color-and-highlights-with-your-haircut", label: "Plan a haircut and color appointment together" },
      },
    ],
    relatedServices: ["color-highlights", "haircut-styling"],
  }),
];
