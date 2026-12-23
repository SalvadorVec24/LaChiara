import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- SVG: no hay nada que optimizar */}
          <img src="/logo-blanco.svg" alt={site.name} width={230} height={92} />
          <p className="footer-slogan">{site.slogan}</p>
        </div>
        <ul>
          {nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li><Link href="/panel">Ingreso franquicias</Link></li>
        </ul>
        {(site.address || site.hours || site.whatsapp || site.instagram) && (
          <address>
            {site.address && <p>{site.address}</p>}
            {site.hours && <p>{site.hours}</p>}
            {site.whatsapp && <p><a href={`https://wa.me/${site.whatsapp}`}>Escribinos por WhatsApp</a></p>}
            {site.instagram && <p><a href={`https://instagram.com/${site.instagram}`}>@{site.instagram}</a></p>}
          </address>
        )}
      </div>
    </footer>
  );
}
