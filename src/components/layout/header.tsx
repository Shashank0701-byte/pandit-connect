"use client"
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Sprout } from 'lucide-react';
import { useState } from 'react';
import { ThemeSwitcher } from '../theme-switcher';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-50 w-full border-b">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2" onClick={closeMenu}>
          <Sprout className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">PanditConnect</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/#features" className="text-muted-foreground transition-colors hover:text-foreground">
            Features
          </Link>
          <Link href="/#priests" className="text-muted-foreground transition-colors hover:text-foreground">
            Find a Pandit
          </Link>
          <Link href="/#pujas" className="text-muted-foreground transition-colors hover:text-foreground">
            Pujas
          </Link>
          <Link href="/#products" className="text-muted-foreground transition-colors hover:text-foreground">
            Shop
          </Link>
          <Link href="#" className="text-muted-foreground transition-colors hover:text-foreground">
            About Us
          </Link>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <ThemeSwitcher />
          <Button variant="ghost">Log In</Button>
          <Button>Sign Up</Button>
        </div>
        <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <div className="grid gap-4 py-6">
              <Link href="/" className="flex items-center gap-2 mb-4" onClick={closeMenu}>
                <Sprout className="h-6 w-6 text-primary" />
                <span className="font-bold text-lg font-headline">PanditConnect</span>
              </Link>
              <Link href="/#features" className="text-lg font-medium" onClick={closeMenu}>
                Features
              </Link>
              <Link href="/#priests" className="text-lg font-medium" onClick={closeMenu}>
                Find a Pandit
              </Link>
              <Link href="/#pujas" className="text-lg font-medium" onClick={closeMenu}>
                Pujas
              </Link>
              <Link href="/#products" className="text-lg font-medium" onClick={closeMenu}>
                Shop
              </Link>
              <Link href="#" className="text-lg font-medium" onClick={closeMenu}>
                About Us
              </Link>
              <div className="flex flex-col gap-2 mt-4">
                <ThemeSwitcher />
                <Button variant="ghost" onClick={closeMenu}>Log In</Button>
                <Button onClick={closeMenu}>Sign Up</Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
