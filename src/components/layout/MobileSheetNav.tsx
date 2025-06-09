
'use client';

import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'; // SheetClose removed as it's not used explicitly for programmatic close here.
import SidebarNav, { type NavItem } from './SidebarNav'; // NavItem type now uses iconName
import Logo from '../Logo';

interface MobileSheetNavProps {
  navItems: NavItem[]; // This will now be NavItem with iconName
}

const MobileSheetNav = ({ navItems }: MobileSheetNavProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden text-primary-foreground">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle Navigation</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 bg-sidebar text-sidebar-foreground p-0">
        <div className="p-4 border-b border-sidebar-border">
          <Logo />
        </div>
        {/* Removed SheetClose from here, clicking an item in SidebarNav will navigate and can close sheet if needed via onOpenChange */}
        <div onClick={() => setIsOpen(false)}>
         <SidebarNav navItems={navItems} />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSheetNav;
