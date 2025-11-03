"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, Library, ListMusic, Info, Github, Mail, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { AboutDialog } from "./about-dialog";
import { Logo } from "./icons";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/search", label: "Search", icon: Search },
  { href: "/library", label: "Your Library", icon: Library },
  { href: "/playlists", label: "AI Playlists", icon: ListMusic },
];

export function AppNav() {
  const pathname = usePathname();

  return (
    <Sidebar className="border-r border-sidebar-border" collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
           <Logo className="w-8 h-8 text-primary" />
           <span className="font-bold text-lg text-sidebar-foreground">MuseFlow AI</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
         <AboutDialog>
            <SidebarMenu>
                <SidebarMenuItem>
                    <SidebarMenuButton tooltip="About">
                        <Info />
                        <span>About</span>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </AboutDialog>
      </SidebarFooter>
    </Sidebar>
  );
}
