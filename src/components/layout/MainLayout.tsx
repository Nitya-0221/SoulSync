
'use client';

import { useState, useEffect } from 'react';
import { UserCircle, LogOut, Settings as SettingsIcon, CreditCard, User as UserIcon } from 'lucide-react';
import Logo from '../Logo';
import SidebarNav from './SidebarNav'; 
import MobileSheetNav from './MobileSheetNav';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';

export interface NavItem {
  href: string;
  label: string;
  iconName: string; 
}

const navItems: NavItem[] = [
  { href: '/', label: 'Dashboard', iconName: 'Home' },
  { href: '/journal', label: 'Journal', iconName: 'BookOpen' },
  { href: '/support-groups', label: 'Support Groups', iconName: 'Users' },
  { href: '/ai-assistant', label: 'AI Companion', iconName: 'Bot' }, 
  { href: '/connect', label: 'Connect Counselor', iconName: 'PhoneForwarded' },
  { href: '/settings', label: 'Settings', iconName: 'Settings' }, 
];

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  const [currentYear, setCurrentYear] = useState<number | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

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
              <Button variant="ghost" className="relative h-10 w-10 rounded-full" aria-label="Open user menu">
                <Avatar className="h-10 w-10 border border-primary">
                  <AvatarFallback className="bg-muted">
                    <UserCircle className="h-7 w-7 text-primary" />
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
              <DropdownMenuItem asChild>
                <Link href="/profile">
                  <UserIcon className="mr-2 h-4 w-4" />
                  Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/billing">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Billing
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/settings">
                  <SettingsIcon className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/login">
                  <LogOut className="mr-2 h-4 w-4" />
                  Log out
                </Link>
              </DropdownMenuItem>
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
      <footer className="p-6 text-center text-xs text-muted-foreground border-t border-border/40 space-y-4">
        <div>
          <Button
            variant="link"
            className="px-1 h-auto text-xs text-muted-foreground hover:text-primary hover:no-underline"
            onClick={() => toast({ title: "Navigation", description: "This would take you to the Privacy Policy page." })}
          >
            Privacy Policy
          </Button>
          <span className="mx-1 text-muted-foreground/80">·</span>
          <Button
            variant="link"
            className="px-1 h-auto text-xs text-muted-foreground hover:text-primary hover:no-underline"
            onClick={() => toast({ title: "Navigation", description: "This would take you to the Terms of Service page." })}
          >
            Terms of Service
          </Button>
          <span className="mx-1 text-muted-foreground/80">·</span>
          <Button
            variant="link"
            className="px-1 h-auto text-xs text-muted-foreground hover:text-primary hover:no-underline"
            onClick={() => toast({ title: "Navigation", description: "This would take you to a Contact Us page or modal." })}
          >
            Contact Us
          </Button>
        </div>
        <p className="max-w-3xl mx-auto text-balance leading-relaxed">
          <strong>Disclaimer:</strong> SoulSync is designed for wellness tracking and emotional support. It is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition. Never disregard professional medical advice or delay in seeking it because of something you have read on this application. If you are in a crisis or any other person may be in danger - don't use this site. Please seek immediate help from emergency services or a crisis hotline.
        </p>
        <div>
          {currentYear ? (
            <p>© {currentYear} SoulSync. All Rights Reserved.</p>
          ) : (
            <p>&nbsp;</p> 
          )}
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
