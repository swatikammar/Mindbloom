'use client';

import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarInset,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { useIsMobile } from '@/hooks/use-mobile';
import {
  ListChecks,
  MessagesSquare,
  Smile,
  User,
  Wind,
} from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  
  const isActive = (path: string) => {
    if (path === '/') return pathname === '/';
    return pathname.startsWith(path);
  }

  return (
    <SidebarProvider defaultOpen={!isMobile} open={!isMobile}>
      <Sidebar side="left" variant="sidebar" collapsible="icon">
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarMenu className="flex-1">
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/"
              asChild
              isActive={isActive('/')}
              tooltip={{ children: 'Chat' }}
            >
              <a href="/">
                <MessagesSquare />
                <span>Chat</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/mood"
              asChild
              isActive={isActive('/mood')}
              tooltip={{ children: 'Mood Tracking' }}
            >
              <a href="/mood">
                <Smile />
                <span>Mood Tracking</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/relax"
              asChild
              isActive={isActive('/relax')}
              tooltip={{ children: 'Relaxation' }}
            >
              <a href="/relax">
                <Wind />
                <span>Relaxation</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton
              href="/goals"
              asChild
              isActive={isActive('/goals')}
              tooltip={{ children: 'Goals' }}
            >
              <a href="/goals">
                <ListChecks />
                <span>Goals</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <SidebarSeparator />
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton tooltip={{ children: 'Profile' }} asChild>
                <a href="#">
                  <Avatar className="size-8">
                    <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">User</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
}
