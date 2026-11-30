const address = {
  street: "101 N Saint Johns Church Rd",
  locality: "Camp Hill",
  region: "PA",
  postalCode: "17011",
};

export const shop = {
  name: "Men's Hair Palace",
  ...address,
  city: `${address.locality}, ${address.region} ${address.postalCode}`,
  phones: {
    frontDesk: { purpose: "front desk", number: "(717) 216-5180", href: "tel:+17172165180" },
    bookings: { purpose: "bookings", number: "(717) 303-5607", href: "tel:+17173035607" },
  },
  booking: "https://menshairpalace.bookedby.com/search-list-view",
  directions: "https://maps.app.goo.gl/6xVYuUscaE3HCJnj7",
  googleReviews: {
    rating: 4.9,
    count: 83,
    writeUrl: "https://search.google.com/local/writereview?placeid=ChIJu8lrFuvDyIkRRY1gHbcqxrQ",
  },
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d807.0233008208916!2d-76.96217883036017!3d40.23863149821684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c8c3eb166bc9bb%3A0xb4c62ab71d608d45!2sMen's%20Hair%20Palace!5e1!3m2!1sne!2snp!4v1796058979238!5m2!1sne!2snp",
  facebook: "https://www.facebook.com/profile.php?id=61577183498318",
  instagram: "https://www.instagram.com/mens_hair_palace/",
};

export const shopPhoneNumbers = Object.values(shop.phones);
export const shopPhoneText = shopPhoneNumbers.map(({ purpose, number }) => `For ${purpose}:\n\t${number}`).join("\n\n");

export const contactLink = { label: "Contact", href: "/contact" };
export const locationLink = { label: "Location", href: "/location" };
export const privacyLink = { label: "Privacy Policy", href: "/privacy-policy" };
export const termsLink = { label: "Terms of Service", href: "/terms-of-service" };
export const legalLinks = [privacyLink, termsLink];

export const siteLinks = [
  { label: "Services", href: "/services" },
  locationLink,
  { label: "Blog", href: "/blog" },
  contactLink,
];

export const headerLinks = siteLinks.filter(({ href }) => href !== "/blog");

export const services = [
  {
    slug: "haircut-styling",
    name: "Haircut & Styling",
    title: "Men's Haircuts & Styling",
    seoTitle: "Men's Haircuts",
    description: "From sharp fades to classic cuts, our expert barbers craft styles tailored to you.",
    seoDescription: "Book a men's haircut in Camp Hill, PA. Choose a fade, taper, scissor cut, or classic style at Men's Hair Palace. Haircuts start at $30.",
    duration: "45 min",
    startingPrice: 30,
    image: "/images/haircut.webp",
    imageAlt: "Barber using clippers to shape the back of a short men's haircut",
    intro: "Come in for a cleanup or try a new style. We can help you choose a fade, taper, or scissor cut that works with your hair texture and how much time you want to spend styling it.",
    expectations: [
      "Talk through the length you want to keep on top and how short you'd like the sides and back.",
      "Choose a softer transition for a classic cut or a closer fade for more contrast.",
      "Ask which styling product and routine will help you get a similar finish at home.",
    ],
    preparation: "Bring a reference photo if you have one. If you know the clipper guard you liked last time, mention it. If you don't, point out what you want shorter and which areas should stay longer.",
  },
  {
    slug: "beard-grooming",
    name: "Beard & Grooming",
    title: "Beard Trims & Grooming",
    seoTitle: "Beard Trims",
    description: "Keep your beard looking sharp and defined with our professional trimming services.",
    seoDescription: "Get a beard trim in Camp Hill, PA, at Men's Hair Palace. Define your cheek line and neckline or tidy up a growing beard. Trims start at $25.",
    duration: "30 min",
    startingPrice: 25,
    image: "/images/beard.webp",
    imageAlt: "Barber defining a beard line with a straight razor",
    intro: "A trim doesn't have to mean going shorter. Decide whether you want to maintain your current length, tidy the edges while growing it out, or shape the beard for a different look.",
    expectations: [
      "Choose which areas to leave full, such as the chin, and where to take bulk out.",
      "Discuss whether you prefer softly defined edges or a sharper cheek line and neckline.",
      "Let your barber know how much of the mustache you'd like to clear from your upper lip.",
    ],
    preparation: "Show your barber how your beard naturally sits instead of pressing it flat with balm just before the visit. If you're growing it out, say so before the first trim so the overall length is preserved.",
  },
  {
    slug: "hot-towel-shave",
    name: "Hot Towel Shave",
    title: "Hot Towel Shaves",
    seoTitle: "Hot Towel Shaves",
    description: "Experience the luxury of a traditional hot lather shave with precision and comfort.",
    seoDescription: "Book a traditional hot towel shave in Camp Hill, PA. Men's Hair Palace pairs a warm towel and lather with a close shave, starting at $40.",
    duration: "40 min",
    startingPrice: 40,
    image: "/images/shave.webp",
    imageAlt: "Barber holding a towel beside a client with shave lather on his face",
    intro: "A warm towel and lather are the starting point for this traditional barbershop shave. It's an option when you want to go clean-shaven before an event or simply want more time and care than an everyday shave at home.",
    expectations: [
      "Tell your barber whether you want a clean shave or have a mustache or other area you'd like to keep.",
      "The warm towel softens the facial hair before the lather and shave.",
      "Point out areas that tend to feel sensitive when you shave, especially around the neck and jaw.",
    ],
    preparation: "There's no need to shave right before the appointment. Tell your barber about any products you've reacted to, and mention any cuts or irritation before the service starts.",
  },
  {
    slug: "color-highlights",
    name: "Color & Highlights",
    title: "Men's Hair Color & Highlights",
    seoTitle: "Men's Hair Color",
    description: "Refresh or transform your style with premium Aveda and Paul Mitchell color services.",
    seoDescription: "Explore men's hair color and highlights in Camp Hill, PA. Talk through subtle changes, gray blending, or a bolder look at Men's Hair Palace.",
    duration: "60 min",
    startingPrice: 50,
    image: "/images/color.webp",
    imageAlt: "Foils applied to a client's hair for highlights",
    intro: "Whether you want a subtle change or more noticeable contrast, start with a conversation about your current hair, the look you're after, and how much upkeep you want. Our color services use products from Aveda and Paul Mitchell.",
    expectations: [
      "Share a photo that shows the tone and placement you're looking for, not just the haircut.",
      "Ask about subtle highlights, blending gray, or going for a stronger change in color.",
      "Time and pricing can vary with your hair and goal, especially when lightening previously colored hair.",
    ],
    preparation: "Tell your barber what color products you've used before, including at-home dye. Call ahead if you're planning a dramatic change or if you have a known dye sensitivity, so you can discuss the right appointment and any patch-test requirements.",
  },
  {
    slug: "facial-treatments",
    name: "Facial & Treatments",
    title: "Men's Facials & Treatments",
    seoTitle: "Men's Facials",
    description: "Indulge in revitalizing skincare with Aveda facials and rosemary mint therapy.",
    seoDescription: "Explore Aveda facials and rosemary mint treatments for men in Camp Hill, PA. Men's Hair Palace offers grooming treatments starting at $25.",
    duration: "20 min",
    startingPrice: 25,
    image: "/images/facial.webp",
    imageAlt: "Grooming professional applying a facial mask with a brush",
    intro: "Take a short break with an Aveda facial or ask about the rosemary mint treatment. If you're deciding between options, tell us what kind of grooming appointment you're planning and what products you normally use.",
    expectations: [
      "Ask about the facial and rosemary mint options before you book.",
      "Let us know about known ingredient sensitivities and any grooming products you'd like to avoid.",
      "If you're also booking a shave or haircut, call ahead to check time and availability for both services.",
    ],
    preparation: "Bring a list of any product ingredients you know you need to avoid. If you've recently had a skin treatment elsewhere or your skin is irritated, mention it before booking so the shop can advise on timing.",
  },
  {
    slug: "full-experience",
    name: "The Full Experience",
    title: "The Full Experience Grooming Package",
    seoTitle: "Men's Grooming Package",
    description: "Our signature package combining haircut, beard trim, and hot towel treatment.",
    seoDescription: "Book a haircut, beard trim, and hot towel treatment in one visit at Men's Hair Palace in Camp Hill, PA. The Full Experience starts at $85.",
    duration: "90 min",
    startingPrice: 85,
    image: "/images/full-experience.webp",
    imageAlt: "Barber styling a client's short hair in the shop",
    intro: "Plan one visit for a haircut, a beard trim, and a hot towel treatment. It's a useful option when you want the haircut and beard shape to work together, rather than booking each service separately.",
    expectations: [
      "Choose a haircut and talk through how the sideburns should meet the beard.",
      "Decide which parts of your beard should stay full and which edges need a tidy-up.",
      "Finish with a hot towel treatment. If you want a standalone clean shave, ask about the Hot Towel Shave instead.",
    ],
    preparation: "Set aside about 90 minutes and bring any haircut or beard reference photos. If you're booking before a wedding or other event, allow room in your schedule rather than planning the appointment right before you have to leave.",
  },
] as const;

export type Service = (typeof services)[number];
export type ServiceSlug = Service["slug"];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

const weekdayHours = { opens: "10:00", closes: "19:00", label: "10:00 AM - 7:00 PM" };

export const shopHours = [
  ["Monday", weekdayHours],
  ["Tuesday", weekdayHours],
  ["Wednesday", weekdayHours],
  ["Thursday", weekdayHours],
  ["Friday", weekdayHours],
  ["Saturday", { opens: "09:00", closes: "17:00", label: "9:00 AM - 5:00 PM" }],
  ["Sunday", { opens: "09:00", closes: "16:00", label: "9:00 AM - 4:00 PM" }],
] as const;
