import { shop } from "./site-data";

export function ShopMap() {
  return (
    <iframe className="shop-map" src={shop.mapEmbed} title={`Google Maps: ${shop.name} in ${shop.locality}, ${shop.region}`}
      width={600} height={450} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
  );
}
