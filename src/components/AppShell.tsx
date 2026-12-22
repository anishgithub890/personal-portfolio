"use client";

import Sidebar from "@/components/Sidebar";
import { usePathname } from "next/navigation";
import LegalNotice from "@/components/LegalNotice";

const ACCOUNT_PATHS = ["/dashboard", "/admin/dashboard", "/cover-letter"];
const SIGN_IN_PATHS = ["/owner-access", "/auth/signin", "/auth/forgot-password", "/auth/reset-password"];

/** Every other page, including the 404, brings its own shell. */
export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (SIGN_IN_PATHS.includes(pathname)) {
    return <main className="relative min-h-screen">{children}</main>;
  }

  if (!ACCOUNT_PATHS.includes(pathname)) return <>{children}</>;

  return (
    <>
      <Sidebar />
      <LegalNotice />
      <div className="pointer-events-none fixed inset-0 opacity-70">
        <div className="grid-shell h-full w-full" />
      </div>
      <main className="relative min-h-screen lg:ml-[288px]">{children}</main>
    </>
  );
}
