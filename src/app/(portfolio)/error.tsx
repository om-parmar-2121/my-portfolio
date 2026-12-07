"use client";

import Link from "next/link";

export default function PortfolioError({ retry }: { retry: () => void }) {
  return (
    <section className="site-container editorial-page min-h-[52vh]" aria-labelledby="error-title">
      <h1 id="error-title" className="editorial-display">This page couldn’t load.</h1>
      <div className="editorial-actions">
        <button className="ui-button ui-button-primary" type="button" onClick={retry}>Try again</button>
        <Link className="ui-button ui-button-secondary" href="/">Back to home</Link>
      </div>
    </section>
  );
}
