import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ui from "./ui.module.css";

interface PageHeaderProps {
  title: string;
  summary?: string;
  back?: { href: string; label: string };
  children?: React.ReactNode;
}

export default function PageHeader({ title, summary, back, children }: PageHeaderProps) {
  return (
    <header className={ui.pageHeader}>
      {back && <Link href={back.href} className={ui.back}><ArrowLeft size={15} aria-hidden="true" /> {back.label}</Link>}
      <h1>{title}</h1>
      {summary && <p>{summary}</p>}
      {children}
    </header>
  );
}
