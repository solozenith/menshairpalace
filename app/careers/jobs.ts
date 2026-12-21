import { careersLink } from "../site-data";

type Job = {
  slug: string;
  title: string;
  location: string;
  workplace: string;
  schedule: string;
  preview: string;
  compensation: string;
  summary: string;
  responsibilities: [label: string, description: string][];
  qualifications: [label: string, description: string][];
  benefits: string[];
};

export const jobs: Job[] = [
  {
    slug: "licensed-salon-manager",
    title: "Licensed Salon Manager",
    location: "Harrisburg, PA",
    workplace: "On-site",
    schedule: "Full-time",
    preview: "Split your time between cutting hair, coaching our stylists and barbers, and running the salon day to day.",
    compensation: "Hourly pay based on your experience, plus daily tips and monthly performance bonuses.",
    summary: "We are looking for a hands-on, licensed Salon Manager to lead our daily operations, coach our stylists and barbers, and ensure every client leaves looking and feeling their best.",
    responsibilities: [
      ["Lead Daily Operations", "Oversee opening and closing procedures, manage staff schedules, handle shift coverage when call-offs happen, and run daily POS and check-in systems."],
      ["Build & Coach a Winning Team", "Recruit, interview, onboard, and mentor stylists and barbers to help them grow their technical skills, confidence, and client retention."],
      ["Deliver Hands-On Service", "Cut hair and provide grooming services on the floor alongside the team, balancing chair time with administrative duties based on salon needs."],
      ["Set the Service Standard", "Champion exceptional customer care, build strong relationships with regular clients, and resolve any guest concerns quickly and professionally."],
      ["Manage Salon Business & Inventory", "Track daily salon metrics, manage retail and backbar product inventory, place supply orders, and ensure profitability."],
      ["Maintain Compliance & Cleanliness", "Keep workstations, tools, and common areas spotless while enforcing Pennsylvania State Board hygiene, licensing, and safety standards."],
    ],
    qualifications: [
      ["Active License", "A current Pennsylvania Cosmetology or Barber license is required."],
      ["Leadership Experience", "Previous salon, barbershop, spa, or retail management experience is preferred, though strong senior stylists ready to step into leadership are encouraged to apply."],
      ["Technical & Coaching Skills", "Strong men's haircutting and grooming skills with a passion for helping other stylists improve."],
      ["Tech & Organization", "Comfort using salon booking and POS software, reading basic sales reports, and organizing staff schedules."],
      ["Flexible Availability", "Ability to work a full-time retail schedule, including evenings and weekends as business needs require."],
    ],
    benefits: [
      "Competitive base pay plus daily tips and monthly performance bonuses",
      "Steady flow of walk-in and booked clientele, with no booth rent or hidden fees",
      "Supportive, drama-free team culture with opportunities to grow as we expand",
      "Employee discounts on grooming products and services",
    ],
  },
];

export function getJob(slug: string) {
  return jobs.find((job) => job.slug === slug);
}

export function jobPath(job: Job) {
  return `${careersLink.href}/${job.slug}`;
}
