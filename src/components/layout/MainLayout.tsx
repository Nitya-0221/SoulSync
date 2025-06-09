
import { UserCircle } from 'lucide-react';
import Logo from '../Logo';
import SidebarNav, { type NavItem as SidebarNavItem } from './SidebarNav'; // Renamed to avoid conflict
import MobileSheetNav from './MobileSheetNav';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';

// Updated NavItem type to use iconName (string)
export interface NavItem {
  href: string;
  label: string;
  iconName: string; // Changed from icon: LucideIcon
}

const navItems: NavItem[] = [
  { href: '/', label: 'Dashboard', iconName: 'Home' },
  { href: '/journal', label: 'Journal', iconName: 'BookOpen' },
  { href: '/support-groups', label: 'Support Groups', iconName: 'Users' },
  { href: '/connect', label: 'Connect Counselor', iconName: 'PhoneForwarded' },
  { href: '/settings', label: 'Settings', iconName: 'Settings' }, // Assuming 'Settings' is the string key for SettingsIcon
];

const MainLayout = ({ children }: { children: React.ReactNode }) => {
  // Cast to SidebarNavItem[] for components expecting the old type with LucideIcon,
  // This will be resolved once SidebarNav and MobileSheetNav are updated to use iconName
  const sidebarNavItems: SidebarNavItem[] = navItems.map(item => ({
    ...item,
    // This is a temporary step, SidebarNav will be updated to handle iconName directly
    // For now, we are just satisfying the existing SidebarNavItem type by providing a placeholder or actual icon
    // The real fix is in SidebarNav.tsx to use iconName
  })) as unknown as SidebarNavItem[];


  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            {/* MobileSheetNav will also need to be adapted or use SidebarNav which handles iconName */}
            <MobileSheetNav navItems={navItems} />
            <div className="hidden md:block">
              <Logo />
            </div>
          </div>
          <div className="md:hidden"> {/* Mobile logo centered if no user avatar */}
            <Logo />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10 border border-primary">
                  <AvatarImage src="https://placehold.co/100x100" alt="User Avatar" data-ai-hint="user avatar" />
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
          {/* SidebarNav will be updated to accept NavItem[] with iconName */}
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
