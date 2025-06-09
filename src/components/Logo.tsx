import Link from 'next/link';
import { Sparkles } from 'lucide-react';

const Logo = () => {
  return (
    <Link 
      href="/" 
      className="flex items-center text-2xl font-bold font-headline text-sidebar-primary-foreground hover:text-sidebar-primary-foreground/90 transition-colors"
    >
      <Sparkles className="mr-2 h-7 w-7" />
      SoulSync
    </Link>
  );
};

export default Logo;
