import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return <main id="main-content" tabIndex={-1} className="site-width detail-page">
    <header className="detail-header">
      <p className="terminal-label section-tag">404 / PAGE UNAVAILABLE</p>
      <h1>Page not found<span>.</span></h1>
      <Link className="blue-button" href="/"><ArrowLeft size={16}/> Back to index</Link>
    </header>
  </main>;
}
