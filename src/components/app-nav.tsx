"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Library, ListMusic, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AboutDialog } from "./about-dialog";
import { Logo } from "./icons";
import { useIsMobile } from "@/hooks/use-mobile";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/search", label: "Search", icon: Search },
  { href: "/library", label: "Your Library", icon: Library },
  { href: "/playlists", label: "AI Playlists", icon: ListMusic },
];

function DesktopNav() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Logo className="w-6 h-6 text-primary" />
            <span className="font-bold sm:inline-block">
              MuseFlow AI
            </span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "transition-colors hover:text-primary",
                pathname === item.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center justify-end space-x-2">
          <AboutDialog>
            <Button variant="ghost" size="icon">
              <Info className="h-5 w-5" />
              <span className="sr-only">About</span>
            </Button>
          </AboutDialog>
        </div>
      </div>
    </header>
  );
}

function MobileNav() {
    const pathname = usePathname();
    return (
        <header className="fixed bottom-0 left-0 right-0 z-40 w-full border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <nav className="grid h-16 grid-cols-5 items-center justify-items-center gap-x-2 px-2">
                {navItems.map((item) => (
                <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                        "flex flex-col items-center gap-1.5 rounded-md p-2 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                        pathname === item.href
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                >
                    <item.icon className="h-5 w-5" />
                    <span className="truncate">{item.label}</span>
                </Link>
                ))}
                 <AboutDialog>
                    <button className={cn(
                        "flex flex-col items-center gap-1.5 rounded-md p-2 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                        "text-muted-foreground"
                    )}>
                        <Info className="h-5 w-5" />
                        <span className="truncate">About</span>
                    </button>
                </AboutDialog>
            </nav>
        </header>
    );
}

export function AppNav() {
  const isMobile = useIsMobile();
  return isMobile ? <MobileNav /> : <DesktopNav />;
}
