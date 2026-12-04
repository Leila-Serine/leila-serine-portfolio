import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main id="main-content" tabIndex={-1} className="site-width detail-page">
    <header className="detail-header">
      <p className="eyebrow">404</p>
      <h1 className="editorial-title">Page not found<em>.</em></h1>
      <Link className="quiet-link" href="/"><ArrowLeft size={16} aria-hidden="true" /> Back to home</Link>
    </header>
  </main>;
}
