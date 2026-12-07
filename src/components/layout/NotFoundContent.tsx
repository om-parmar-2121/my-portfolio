import Link from "next/link";

export function NotFoundContent() {
  return (
    <section className="site-container editorial-page min-h-[52vh]" aria-labelledby="not-found-title">
      <p className="editorial-label">404</p>
      <h1 id="not-found-title" className="editorial-display">Page <em>not found.</em></h1>
      <p className="editorial-intro">The address may have changed. You can return to the homepage or browse the project archive.</p>
      <div className="editorial-actions">
        <Link className="ui-button ui-button-primary" href="/">Back to home</Link>
        <Link className="ui-button ui-button-secondary" href="/work">Browse projects</Link>
      </div>
    </section>
  );
}
