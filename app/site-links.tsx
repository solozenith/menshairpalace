import { Icon } from "./icons";
import { shop, shopPhoneNumbers } from "./site-data";

export function AppointmentLink({ light = false, label = "Book Appointment" }: { light?: boolean; label?: string }) {
  return (
    <a className={`button button--large ${light ? "button--light" : "button--dark"}`}
      href={shop.booking} target="_blank" rel="noopener noreferrer">
      {label} <Icon name="chevron" />
    </a>
  );
}

export function ShopPhoneLinks() {
  return (
    <dl className="shop-phone-links">
      {shopPhoneNumbers.map(({ purpose, number, href }) => (
        <div key={purpose}>
          <dt>For {purpose}:</dt>
          <dd><a href={href}><Icon name="phone" size={16} /> {number}</a></dd>
        </div>
      ))}
    </dl>
  );
}

export function SocialLinks() {
  return (
    <div className="social-links">
      <a href={shop.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
        <Icon name="facebook" size={20} />
      </a>
      <a href={shop.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
        <Icon name="instagram" size={20} />
      </a>
    </div>
  );
}
