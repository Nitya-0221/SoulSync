
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import type { LucideProps } from 'lucide-react';
import { Home, BookOpen, Users, PhoneForwarded, Settings as SettingsIcon, Bot } from 'lucide-react'; // Added Bot
import type { ForwardRefExoticComponent, RefAttributes } from 'react';

// Define a type for the icon map
type IconMap = {
  [key: string]: ForwardRefExoticComponent<Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>>;
};

// Create the icon map
const iconMap: IconMap = {
  Home,
  BookOpen,
  Users,
  PhoneForwarded,
  Settings: SettingsIcon,
  Bot, // Added Bot
};

export interface NavItem {
  href: string;
  label: string;
  iconName: string; 
}

interface SidebarNavProps {
  navItems: NavItem[];
}

const SidebarNav = ({ navItems }: SidebarNavProps) => {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-2 px-2 py-4">
      {navItems.map((item) => {
        const IconComponent = iconMap[item.iconName];
        const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
        return (
          <Button
            key={item.href}
            asChild
            variant={isActive ? 'secondary' : 'ghost'}
            size="lg"
            className={cn(
              'w-full justify-start text-base h-12',
              isActive 
                ? 'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90' 
                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
            )}
          >
            <Link href={item.href}>
              {IconComponent && <IconComponent className="mr-3 h-5 w-5" />}
              {item.label}
            </Link>
          </Button>
        );
      })}
    </nav>
  );
};

export default SidebarNav;
