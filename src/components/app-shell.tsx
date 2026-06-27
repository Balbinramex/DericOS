import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { LiveDateTime } from "@/components/live-datetime";
import { NAV_ITEMS, SIDEBAR_NAV_ITEMS } from "@/lib/mock-data";

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      <Sidebar items={SIDEBAR_NAV_ITEMS} />

      <div className="flex flex-1 flex-col">
        <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 backdrop-blur-sm">
          <div className="flex h-16 items-center justify-between px-6">
            <div>
              <h1 className="text-base font-semibold tracking-tight text-[var(--color-foreground)] lg:hidden">
                Deric OS
              </h1>
              <div className="hidden lg:block">
                <LiveDateTime />
              </div>
            </div>
            <div className="lg:hidden">
              <LiveDateTime />
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-8 pb-24 lg:px-8 lg:py-10 lg:pb-10">
          {children}
        </main>
      </div>

      <MobileNav items={NAV_ITEMS} />
    </div>
  );
}
