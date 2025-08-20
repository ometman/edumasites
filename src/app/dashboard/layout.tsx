"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  BarChart3,
  Globe,
  Home,
  LayoutTemplate,
  Palette,
  Settings,
  Sparkles,
  Wind,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: Home, label: "Home", tooltip: "Home" },
  { href: "/dashboard/editor", icon: Palette, label: "Editor", tooltip: "Editor" },
  { href: "/dashboard/templates", icon: LayoutTemplate, label: "Templates", tooltip: "Templates" },
  { href: "/dashboard/domain", icon: Globe, label: "Domain", tooltip: "Domain" },
  { href: "/dashboard/analytics", icon: BarChart3, label: "Analytics", tooltip: "Analytics" },
  { href: "/dashboard/seo", icon: Sparkles, label: "SEO Tools", tooltip: "SEO Tools" },
  { href: "/dashboard/settings", icon: Settings, label: "Settings", tooltip: "Settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader className="items-center justify-center p-4">
          <Link href="/" className="group-data-[collapsible=icon]:-ml-2">
            <Wind className="size-8 text-primary" />
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                  <SidebarMenuButton tooltip={item.tooltip} isActive={pathname === item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex-1">
             <h1 className="text-lg font-semibold">My Website</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button>Publish</Button>
            <Avatar>
              <AvatarImage src="https://placehold.co/100x100.png" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
