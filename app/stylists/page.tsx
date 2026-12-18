import Image from "next/image";
import { Icon } from "../icons";
import { pageMetadata } from "../seo";
import { shop, stylistsLink } from "../site-data";
import { PortraitGallery } from "./portrait-gallery";
import styles from "./stylists.module.css";

export const metadata = pageMetadata({
  title: "Meet Our Stylists in Camp Hill, PA",
  description: "Meet the team at Men's Hair Palace in Camp Hill, PA. Browse our shop portraits, see each stylist's services and reviews, and book a time with your stylist.",
  path: stylistsLink.href,
  image: {
    src: "/images/stylists/team-portrait.jpeg",
    alt: "Three stylists at Men's Hair Palace in Camp Hill",
    width: 1024,
    height: 682,
  },
});

// Public profiles from the shop's BookedBy service provider directory.
const store = "https://menshairpalace.bookedby.com/store/7574a325-0c4d-11f1-b290-0affde95d7ff";
const stylists = [
  { name: "Bhagi", id: "b4b66700-59e7-4cb9-b54e-8865012fde81" },
  { name: "Carley Borgemenke", id: "082400a8-fbf1-45ba-bd6b-5080bffa711c" },
  { name: "JT", id: "6fdfcc41-11f3-49f1-b591-0e986b9e56d5" },
  { name: "Kamal Bhujel", id: "8c217d09-676e-41ff-9cd4-8c442c527d48" },
  { name: "Kirsten Kuzar", id: "ceff2dff-a937-448a-b57d-c26aa83222d4" },
];

function ShopSeal() {
  return (
    <svg className={styles.seal} viewBox="0 0 128 128" aria-hidden="true" fill="currentColor">
      <defs>
        <path id="seal-top" d="M19 64a45 45 0 1 1 90 0" />
        <path id="seal-bottom" d="M11 64a53 53 0 0 0 106 0" />
      </defs>
      <circle cx="64" cy="64" r="64" fill="var(--cream)" />
      <circle cx="64" cy="64" r="59" fill="none" stroke="currentColor" />
      <circle cx="64" cy="64" r="39" fill="none" stroke="currentColor" strokeWidth=".6" />
      <text textAnchor="middle" fontWeight="600" fontSize="10.5" letterSpacing="1.8">
        <textPath href="#seal-top" startOffset="50%">MEN&apos;S HAIR PALACE</textPath>
        <textPath href="#seal-bottom" startOffset="50%">CAMP HILL, PA</textPath>
      </text>
      <path d="m16 64 1.5 4.5L22 70l-4.5 1.5L16 76l-1.5-4.5L10 70l4.5-1.5zM112 64l1.5 4.5L118 70l-4.5 1.5L112 76l-1.5-4.5L106 70l4.5-1.5z" />
      <g transform="rotate(40 64 64)">
        <path d="M50 35q0 10 12 31l10 14 3-2-9-14zM78 35q0 10-12 31L56 80l-3-2 9-14z" />
        <g fill="none" stroke="currentColor" strokeWidth="3.2">
          <circle cx="51" cy="84" r="6.5" />
          <circle cx="77" cy="84" r="6.5" />
          <path d="M46 88q-3 6-9 4" strokeWidth="2" />
        </g>
        <circle cx="64" cy="62" r="1.4" fill="var(--cream)" />
      </g>
    </svg>
  );
}

export default function StylistsPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="stylists-title">
        <div className={styles.intro}>
          <p className={styles.kicker}>Behind the chair</p>
          <h1 id="stylists-title">Meet Our <em>Stylists</em></h1>
          <p className={styles.copy}>
            We&apos;re the team at Men&apos;s Hair Palace in Camp Hill, PA. Different styles. One standard of excellence. Your signature look, in experienced hands.
          </p>
          <a className={`button button--dark ${styles.cta}`} href="#team">
            Choose a stylist <Icon name="arrow" size={20} />
          </a>
        </div>
        <div className={styles.album}>
          <PortraitGallery />
          <ShopSeal />
        </div>
      </section>

      <section id="team" className={styles.team} aria-labelledby="team-title">
        <div className={styles.collage}>
          <div className={styles.cut}>
            <Image src="/images/stylists/scissor-cut.jpeg" alt="Stylist trimming the hair at the nape with a comb and shears" fill
              sizes="(min-width: 1280px) 448px, (min-width: 800px) 35vw, 70vw" />
          </div>
          <div className={styles.portrait}>
            <Image src="/images/stylists/back-to-back.jpeg" alt="Two stylists posing back to back with shears and clippers" fill
              sizes="(min-width: 1280px) 255px, (min-width: 800px) 20vw, 40vw" />
            <svg className={styles.glints} viewBox="0 0 200 250" aria-hidden="true">
              <defs>
                <path id="glint" d="M0-14Q1-1 10 0Q1 1 0 14Q-1 1-10 0Q-1-1 0-14" />
              </defs>
              <use href="#glint" transform="translate(25 27)" />
              <use href="#glint" transform="translate(41 16) scale(.45)" />
              <use href="#glint" transform="translate(37 84) scale(.55)" />
              <use href="#glint" transform="translate(178 211) scale(.85)" />
              <use href="#glint" transform="translate(165 225) scale(.4)" />
            </svg>
          </div>
        </div>
        <div>
          <h2 id="team-title">Book by stylist</h2>
          <p className={styles.copy}>Select a name to see services, reviews, and available times.</p>
          <ul className={styles.directory}>
            {stylists.map(({ name, id }) => (
              <li key={id}>
                <a href={`${store}/provider/${id}`} target="_blank" rel="noopener noreferrer" aria-label={`Book with ${name} on BookedBy`}>
                  {name}
                  <span>Book <Icon name="arrow" size={19} /></span>
                </a>
              </li>
            ))}
          </ul>
          <p>No preference? <a className="text-link" href={shop.booking} target="_blank" rel="noopener noreferrer">Book with any stylist</a></p>
        </div>
      </section>
    </div>
  );
}
