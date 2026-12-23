import Link from "next/link";
import { isTodo, siteConfig } from "@/lib/site-config";

export function Footer() {
  const { siteName, contactEmail, linkedin, podcastLinks, location } =
    siteConfig;
  return (
    <footer>
      <div className="fname">{siteName}</div>
      <div className="fgrid">
        <div>
          <small>Pages</small>
          <Link href="/about">About</Link>
          <Link href="/podcast">Podcast</Link>
          <Link href="/about#community">Community</Link>
        </div>
        <div>
          <small>Contact</small>
          <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          {isTodo(podcastLinks.youtube) ? null : (
            <a
              href={podcastLinks.youtube}
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
          )}
        </div>
      </div>
      <div className="fbot">
        <span>
          © {new Date().getFullYear()} {siteName}
        </span>
        <span>
          <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link>
        </span>
        <span>{location} · Building in public</span>
      </div>
    </footer>
  );
}
