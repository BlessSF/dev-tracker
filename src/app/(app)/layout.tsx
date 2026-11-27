import { Header } from "@/components/header";

export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-4xl px-4 py-8">{children}</main>
    </>
  );
}
