import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="container">
        <p className="eyebrow">Error 404</p>
        <h1 className="hero-title">This page doesn’t exist.</h1>
        <p className="lead">The link may be outdated, or the page may have moved.</p>
        <div className="actions">
          <a className="btn btn-primary" href="/">
            Back to portfolio
            <ArrowUpRight className="arrow" size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}
