import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/portfolio/PageHeader";
import WorkspaceShell from "@/components/portfolio/WorkspaceShell";
import ui from "@/components/portfolio/ui.module.css";

export const metadata: Metadata = { title: "Page not found | Anish Mahato" };

export default function NotFound() {
  return (
    <WorkspaceShell>
      <PageHeader title="This page doesn’t exist" summary="It may have moved, or the link may be mistyped. Everything on the site is in the menu, and search covers every project." />
      <div className={ui.actions}>
        <Link href="/" className={ui.primary}><ArrowLeft size={16} aria-hidden="true" /> Back to the overview</Link>
        <Link href="/work" className={ui.button}>See my work</Link>
      </div>
    </WorkspaceShell>
  );
}
