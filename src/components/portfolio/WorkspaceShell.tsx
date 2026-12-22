"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useRef, useState } from "react";
import { FileText, Github, Layers3, Linkedin, Mail, Menu, Moon, Sun, X } from "lucide-react";
import { getFooterContent, getHeroContent, getProjects } from "@/lib/portfolio-content";
import { toggleTheme } from "@/lib/theme";
import LegalNotice from "@/components/LegalNotice";
import SearchDialog from "./SearchDialog";
import { isCurrent, navigation } from "./navigation";
import styles from "./shell.module.css";
import ui from "./ui.module.css";

const hero = getHeroContent();
const { contact, social } = getFooterContent();
const projects = getProjects();
const tabs = navigation.filter(({ href }) => href !== "/cv");

export default function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <div className={styles.workspace} data-portfolio>
      <div className={`portfolio-splash ${styles.splash}`} aria-hidden="true">
        <div>
          <span className={styles.mark}><Layers3 size={21} strokeWidth={1.8} /></span>
          <span className={styles.splashName}>{hero.name}</span>
        </div>
        <span className={styles.splashTrack}><span className="portfolio-splash-line" /></span>
      </div>

      <a className={styles.skip} href="#main">Skip to content</a>

      <header className={styles.bar}>
        <Link href="/" className={styles.brand}>
          <span className={styles.mark}><Layers3 size={20} strokeWidth={1.8} aria-hidden="true" /></span>
          {hero.name}
        </Link>
        <div className={styles.utilities}>
          <SearchDialog />
          <button className={ui.iconButton} type="button" onClick={toggleTheme} aria-label="Switch between light and dark theme">
            <Moon className={styles.moon} size={18} aria-hidden="true" />
            <Sun className={styles.sun} size={18} aria-hidden="true" />
          </button>
          <Link href="/cv" className={`${ui.button} ${styles.wideOnly}`}><FileText size={16} aria-hidden="true" /> CV</Link>
          <Link href="/contact" className={`${ui.primary} ${styles.wideOnly}`}><Mail size={16} aria-hidden="true" /> Contact</Link>
          <button ref={menuButton} type="button" className={`${ui.iconButton} ${styles.menuButton}`} aria-controls="portfolio-index"
            aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </header>

      <nav className={styles.tabs} aria-label="Main sections">
        {tabs.map(({ href, label }) => (
          <Link key={href} href={href} aria-current={isCurrent(pathname, href) ? "page" : undefined}>{label}</Link>
        ))}
      </nav>

      <div className={styles.layout}>
        {menuOpen && <div className={styles.scrim} onClick={() => setMenuOpen(false)} aria-hidden="true" />}
        <aside id="portfolio-index" className={styles.sidebar} data-open={menuOpen}>
          <nav aria-label="Portfolio index" className={styles.index} onClick={() => setMenuOpen(false)}>
            <ul>
              {navigation.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link href={href} aria-current={pathname === href ? "page" : undefined}>
                    <Icon size={17} aria-hidden="true" /> {label}
                  </Link>
                  {href === "/work" && (
                    <ul>
                      {projects.map(({ slug, shortName }) => (
                        <li key={slug}>
                          <Link href={`/work/${slug}`} aria-current={pathname === `/work/${slug}` ? "page" : undefined}>{shortName}</Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          {session && <button className={ui.button} type="button" onClick={() => signOut({ callbackUrl: "/" })}>Sign out</button>}
        </aside>

        <div className={styles.column}>
          <main id="main" className={styles.sheet} tabIndex={-1}>{children}</main>
          <footer className={styles.footer}>
            <p suppressHydrationWarning>© {new Date().getFullYear()} {hero.name}</p>
            <ul>
              <li><a href={social.github} target="_blank" rel="noreferrer"><Github size={15} aria-hidden="true" /> GitHub</a></li>
              <li><a href={social.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} aria-hidden="true" /> LinkedIn</a></li>
              <li><a href={`mailto:${contact.email}`}><Mail size={15} aria-hidden="true" /> Email</a></li>
              <li><Link href="/terms">Terms</Link></li>
              <li><Link href="/privacy">Privacy</Link></li>
            </ul>
          </footer>
        </div>
      </div>
      <LegalNotice />
    </div>
  );
}
