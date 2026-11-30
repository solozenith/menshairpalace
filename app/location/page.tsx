import { LocationSection } from "../location-section";
import { pageMetadata } from "../seo";
import { locationLink, shop } from "../site-data";

export const metadata = pageMetadata({
  title: "Location & Hours",
  description: `Find directions, opening hours, and contact information for ${shop.name} in Camp Hill, PA.`,
  path: locationLink.href,
});

export default function LocationPage() {
  return <LocationSection standalone />;
}
