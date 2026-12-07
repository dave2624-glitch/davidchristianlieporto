import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href="#home" translate="no">
          {site.name}
        </a>
        <p className="footer-tagline">{site.tagline}</p>
        <p className="footer-copy">
          © {new Date().getFullYear()} <span translate="no">{site.name}</span>
        </p>
      </div>
    </footer>
  );
}
