import Link from 'next/link';

const Logo = () => {
  return (
    <Link href="/" className="text-2xl font-bold font-headline text-sidebar-primary-foreground hover:text-sidebar-primary-foreground/90 transition-colors">
      SoulSync
    </Link>
  );
};

export default Logo;
