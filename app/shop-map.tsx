import { shop } from "./site-data";

export function ShopMap() {
  return (
    <iframe className="shop-map" src={shop.mapEmbed} title={`Google Maps: ${shop.name} in ${shop.locality}, ${shop.region}`}
      width="100%" height={450} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
  );
}
