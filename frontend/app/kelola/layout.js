import KelolaShell from "@/components/kelola/KelolaShell";

export const metadata = {
  title: "Dashboard Pengurus",
};

export default function KelolaLayout({ children }) {
  return <KelolaShell>{children}</KelolaShell>;
}
