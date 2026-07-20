import type { Metadata } from "next";
import { DashboardShell } from "./shell";

export const metadata: Metadata = {
  title: {
    default: "Dashboard — Bastion",
    template: "%s — Bastion",
  },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardShell>{children}</DashboardShell>;
}
