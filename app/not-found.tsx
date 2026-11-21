import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section">
      <div className="container" style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
        <h1 className="h2">Page not found</h1>
        <p className="lead">The page you're looking for doesn't exist or has moved.</p>
        <Link href="/" className="btn btn-primary">Back to home</Link>
      </div>
    </section>
  );
}
