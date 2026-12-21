import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactForm } from "../../contact/contact-form";
import { getTurnstileConfig } from "../../contact/turnstile";
import { Icon } from "../../icons";
import { pageMetadata } from "../../seo";
import { careersLink, shop, stylistsLink } from "../../site-data";
import styles from "../careers.module.css";
import { getJob, jobPath } from "../jobs";

const teamPhoto = {
  src: "/images/stylists/shears-and-clippers.jpeg",
  alt: "Two Men's Hair Palace stylists holding shears and clippers",
  width: 2000,
  height: 1334,
};

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ submission?: string | string[] }>;
};

export async function generateMetadata({ params }: Props) {
  const job = getJob((await params).slug);
  if (!job) notFound();

  return pageMetadata({
    title: `${job.title} in ${job.location}`,
    description: `Apply for the ${job.title} position at ${shop.name} in ${job.location}. ${job.compensation}`,
    path: jobPath(job),
    image: teamPhoto,
  });
}

export default async function JobPage({ params, searchParams }: Props) {
  const job = getJob((await params).slug);
  if (!job) notFound();
  const { submission } = await searchParams;
  const { frontDesk } = shop.phones;

  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.intro}>
          <Link className={`eyebrow ${styles.back}`} href={careersLink.href}><Icon name="arrow" size={18} /> All openings</Link>
          <h1>{job.title}</h1>
          <div className={styles.facts}>
            <span><Icon name="pin" size={18} /> {job.location} ({job.workplace})</span>
            <span><Icon name="clock" size={18} /> {job.schedule}</span>
          </div>
          <p className={styles.pay}>{job.compensation}</p>
          <div className={styles.actions}>
            <a className={`button button--dark ${styles.apply}`} href="#apply">Apply now <Icon name="arrow" size={20} /></a>
            <Link className="text-link" href={stylistsLink.href}>Meet the team</Link>
          </div>
        </div>
        <div className={styles.photo}>
          <Image src={teamPhoto.src} alt={teamPhoto.alt} fill preload quality={85} sizes="(min-width: 900px) 50vw, 100vw" />
        </div>
      </header>

      <div className={styles.posting}>
        <div className={`prose ${styles.description}`}>
          <h2>About Us</h2>
          <p><a className="text-link" href="https://www.google.com/search?kgmid=%2Fg%2F11xth3plkg">{shop.name}</a> is a fast-paced, high-performing men&apos;s and boys&apos; hair salon in {job.location}. We are dedicated to delivering consistent, top-tier haircuts and grooming services in a welcoming, team-oriented environment.</p>
          <p>{job.summary}</p>

          <h2>What You&apos;ll Do</h2>
          <ul>
            {job.responsibilities.map(([label, description]) => <li key={label}><strong>{label}:</strong> {description}</li>)}
          </ul>

          <h2>What We&apos;re Looking For</h2>
          <ul>
            {job.qualifications.map(([label, description]) => <li key={label}><strong>{label}:</strong> {description}</li>)}
          </ul>

          <h2>Why Join {shop.name}?</h2>
          <ul>
            {job.benefits.map((benefit) => <li key={benefit}>{benefit}</li>)}
          </ul>

          <h2>How to Apply</h2>
          <p>Ready to join our team? <a className="text-link" href="#apply">Submit your resume</a> or call our front desk at <a className="text-link" href={frontDesk.href}>{frontDesk.number}</a> to schedule a quick chat and salon walkthrough.</p>
        </div>
        <div className={styles.application} id="apply" tabIndex={-1}>
          <ContactForm jobSlug={job.slug} key={`${job.slug}:${submission}`} submission={submission}
            siteKey={getTurnstileConfig()?.siteKey} />
        </div>
        <p className={styles.equalOpportunity}>{shop.name} is an equal opportunity employer. All qualified applicants will receive consideration for employment without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, or veteran status.</p>
      </div>
    </article>
  );
}
