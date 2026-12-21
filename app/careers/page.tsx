import Image from "next/image";
import Link from "next/link";
import { Icon } from "../icons";
import { pageMetadata } from "../seo";
import { careersLink, shop, stylistsLink } from "../site-data";
import styles from "./careers.module.css";
import { jobPath, jobs } from "./jobs";

const teamPhoto = {
  src: "/images/stylists/team-portrait.jpeg",
  alt: "Three stylists at Men's Hair Palace",
  width: 1024,
  height: 682,
};

export const metadata = pageMetadata({
  title: careersLink.label,
  description: `Explore current job openings at ${shop.name} and apply to join our team.`,
  path: careersLink.href,
  image: teamPhoto,
});

export default function CareersPage() {
  return (
    <div className={styles.page}>
      <section className={`${styles.hero} ${styles.directory}`} aria-labelledby="openings-title">
        <div className={styles.intro}>
          <p className={`eyebrow ${styles.kicker}`}>Careers at {shop.name}</p>
          <h1 id="openings-title">Open Positions</h1>
          <p className={styles.lead}>Join a team of barbers and stylists who share techniques, pitch in on busy days, and take pride in every cut.</p>
          {jobs.length ? (
            <ul className={styles.openings}>
              {jobs.map((job) => (
                <li key={job.slug}>
                  <Link className={styles.opening} href={jobPath(job)} aria-label={`${job.title}: View job & apply`}>
                    <h2>{job.title}</h2>
                    <div className={styles.facts}>
                      <span><Icon name="pin" /> {job.location} ({job.workplace})</span>
                      <span><Icon name="clock" /> {job.schedule}</span>
                    </div>
                    <p>{job.preview}</p>
                    <span className={`button button--dark ${styles.cardAction}`}>View job &amp; apply <Icon name="arrow" size={18} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p>There are no open positions right now.</p>}
        </div>
        <div className={`${styles.photo} ${styles.team}`}>
          <Image src="/images/stylists/scissor-cut.jpeg" alt="A stylist trimming a client's hair with shears" fill preload quality={85}
            sizes="(min-width: 900px) 50vw, 100vw" />
          <Link className={styles.snapshot} href={stylistsLink.href}>
            <Image src={teamPhoto.src} alt="" width={teamPhoto.width} height={teamPhoto.height} sizes="(min-width: 900px) 18vw, 38vw" />
            <span>Meet the team <Icon name="arrow" /></span>
          </Link>
        </div>
      </section>
    </div>
  );
}
