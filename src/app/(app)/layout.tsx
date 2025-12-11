'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  NotebookPen,
  MessagesSquare,
  BookOpen,
  LogOut,
  CircleUserRound,
  PanelLeft,
  BookUser,
} from 'lucide-react';
import type { NavItem } from '@/lib/types';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { users } from '@/lib/data';
import Logo from '@/components/common/logo';
import { MusicPlayer } from '@/components/common/music-player';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const navItems: NavItem[] = [
  { href: '/dashboard', title: 'Dashboard', icon: LayoutDashboard },
  { href: '/meal-planner', title: 'Meal Planner', icon: NotebookPen },
  { href: '/journal', title: 'Journal', icon: BookUser },
  { href: '/messages', title: 'Messages', icon: MessagesSquare },
  { href: '/resources', title: 'Resources', icon: BookOpen },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const currentUser = users.patient;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{
                      children: item.title,
                      className: 'bg-sidebar-accent text-sidebar-accent-foreground',
                    }}
                  >
                    <a>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <MusicPlayer />
          <div className="flex items-center gap-3 p-2">
            <Avatar className="h-9 w-9">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>
                <CircleUserRound />
              </AvatarFallback>
            </Avatar>
            <div className="overflow-hidden group-data-[collapsible=icon]:hidden">
              <p className="truncate font-semibold">{currentUser.name}</p>
              <p className="truncate text-xs text-sidebar-foreground/70">{currentUser.role}</p>
            </div>
          </div>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/" legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  tooltip={{
                    children: 'Log Out',
                    className: 'bg-sidebar-accent text-sidebar-accent-foreground',
                  }}
                >
                  <a>
                    <LogOut />
                    <span>Log Out</span>
                  </a>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
          <SidebarTrigger>
            <PanelLeft />
          </SidebarTrigger>
          <Logo textClassName="text-foreground" />
        </header>
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
