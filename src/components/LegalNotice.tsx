"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./portfolio/legal.module.css";
import ui from "./portfolio/ui.module.css";

const version = "2026-11-20-international";
const storageKey = "portfolio-legal-acceptance";

export default function LegalNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      setVisible(localStorage.getItem(storageKey) !== version);
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(storageKey, version);
    } catch {
      // Keep the notice dismissible when browser storage is unavailable.
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside aria-label="Terms and privacy notice" className={styles.notice}>
      <h2>Terms &amp; privacy</h2>
      <p>
        Please review the <Link href="/terms" target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</Link> and <Link href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</Link>.
        Selecting Agree to Terms confirms your agreement to the terms. The privacy policy is provided for transparency, not as a request for blanket consent.
      </p>
      <p>This does not authorize marketing or optional tracking. Your choice is saved on this browser.</p>
      <div>
        <button type="button" onClick={accept} className={ui.primary}>Agree to Terms</button>
        <button type="button" onClick={() => setVisible(false)} className={ui.button}>Not now</button>
      </div>
    </aside>
  );
}
