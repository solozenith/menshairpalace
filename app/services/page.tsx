import { pageMetadata } from "../seo";
import { ServicesSection } from "../services-section";

export const metadata = pageMetadata({
  title: "Barber Services in Camp Hill, PA",
  description: "Compare men's haircuts, beard trims, hot towel shaves, color, facials, and grooming packages at Men's Hair Palace in Camp Hill, PA. See starting prices.",
  path: "/services",
});

export default function ServicesPage() {
  return <ServicesSection standalone />;
}
