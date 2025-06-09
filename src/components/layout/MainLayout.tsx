

import { UserCircle } from 'lucide-react';
import Logo from '../Logo';
import SidebarNav from './SidebarNav'; 
import MobileSheetNav from './MobileSheetNav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

export interface NavItem {
  href: string;
  label: string;
  iconName: string; 
}

const navItems: NavItem[] = [
  { href: '/', label: 'Dashboard', iconName: 'Home' },
  { href: '/journal', label: 'Journal', iconName: 'BookOpen' },
  { href: '/support-groups', label: 'Support Groups', iconName: 'Users' },
  { href: '/ai-assistant', label: 'AI Companion', iconName: 'Bot' }, // Added AI Assistant
  { href: '/connect', label: 'Connect Counselor', iconName: 'PhoneForwarded' },
  { href: '/settings', label: 'Settings', iconName: 'Settings' }, 
];

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <MobileSheetNav navItems={navItems} />
            <div className="hidden md:block">
              <Logo />
            </div>
          </div>
          <div className="md:hidden"> 
            <Logo />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border border-primary">
                  <AvatarImage src="https://placehold.co/100x100.png" alt="User Avatar" data-ai-hint="user avatar" />
                  <AvatarFallback>
                    <UserCircle className="h-10 w-10 text-primary" />
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">Jane Doe</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    jane.doe@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex flex-1 container max-w-screen-2xl mx-auto px-0 sm:px-0 lg:px-0">
        <aside className="hidden md:flex md:w-64 lg:w-72 flex-col border-r border-border/40 bg-sidebar text-sidebar-foreground">
          <SidebarNav navItems={navItems} />
        </aside>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto bg-background text-foreground">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
