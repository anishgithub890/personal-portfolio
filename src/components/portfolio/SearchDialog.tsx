"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Search } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { searchEntries } from "@/lib/portfolio-routes";
import { searchable } from "./navigation";
import styles from "./shell.module.css";

export default function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const results = searchEntries(searchable, query);

  useEffect(() => {
    function openWithShortcut(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== "k") return;
      event.preventDefault();
      changeOpen(true);
    }
    window.addEventListener("keydown", openWithShortcut);
    return () => window.removeEventListener("keydown", openWithShortcut);
  }, []);

  function changeOpen(next: boolean) {
    setOpen(next);
    if (!next) return;
    setQuery("");
    setSelected(0);
  }

  function go(href: string) {
    setOpen(false);
    router.push(href);
  }

  function select(index: number) {
    setSelected(index);
    document.getElementById(`search-result-${index}`)?.scrollIntoView({ block: "nearest" });
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (results.length === 0 || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") select((selected + 1) % results.length);
    else if (event.key === "ArrowUp") select((selected - 1 + results.length) % results.length);
    else if (event.key === "Enter") go(results[selected].href);
    else return;
    event.preventDefault();
  }

  return (
    <Dialog open={open} onOpenChange={changeOpen}>
      <DialogTrigger asChild>
        <button type="button" className={styles.search} aria-label="Search portfolio" aria-keyshortcuts="Meta+K Control+K">
          <Search size={17} aria-hidden="true" /><span>Search</span><kbd>⌘K</kbd>
        </button>
      </DialogTrigger>
      <DialogContent animated={false} className={styles.searchDialog} aria-describedby={undefined}>
        <DialogTitle>Search portfolio</DialogTitle>
        <input autoFocus type="search" role="combobox" aria-label="Search pages, projects and tools" aria-expanded={results.length > 0}
          aria-controls="search-results" aria-activedescendant={results.length > 0 ? `search-result-${selected}` : undefined}
          placeholder="Try “RabbitMQ” or “portal”" value={query} onKeyDown={handleKeyDown}
          onChange={(event) => { setQuery(event.target.value); setSelected(0); }} />
        <ul id="search-results" role="listbox" aria-label="Results">
          {results.map(({ href, label }, index) => (
            <li key={href} id={`search-result-${index}`} role="option" aria-selected={index === selected}
              onClick={() => go(href)} onMouseMove={() => setSelected(index)}>
              <span>{label}</span>
              {href.startsWith("/work/") && <small>Project</small>}
              <ArrowRight size={15} aria-hidden="true" />
            </li>
          ))}
        </ul>
        <p role="status" className={styles.searchStatus}>
          {results.length === 0 ? `Nothing matches “${query}”. Try a tool, company or project name.` : ""}
        </p>
      </DialogContent>
    </Dialog>
  );
}
