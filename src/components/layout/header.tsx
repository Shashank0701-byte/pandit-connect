"use client"
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Sprout } from 'lucide-react';
import { useState } from 'react';
import { ThemeSwitcher } from '../theme-switcher';
import { FindPanditDialog } from '../find-pandit-dialog';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isFindPanditOpen, setIsFindPanditOpen] = useState(false);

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
           <Button variant="link" className="text-muted-foreground transition-colors hover:text-foreground p-0" onClick={() => setIsFindPanditOpen(true)}>
              Find a Pandit
            </Button>
          <Link href="/pujas" className="text-muted-foreground transition-colors hover:text-foreground">
            Pujas
          </Link>
          <Link href="/products" className="text-muted-foreground transition-colors hover:text-foreground">
            Shop
          </Link>
          <Link href="/about" className="text-muted-foreground transition-colors hover:text-foreground">
            About Us
          </Link>
        </nav>
        <div className="hidden md:flex items-center gap-2">
          <ThemeSwitcher />
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Sign Up</Link>
          </Button>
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
              <Button variant="link" className="text-lg font-medium justify-start p-0" onClick={() => { closeMenu(); setIsFindPanditOpen(true); }}>
                  Find a Pandit
              </Button>
              <Link href="/pujas" className="text-lg font-medium" onClick={closeMenu}>
                Pujas
              </Link>
              <Link href="/products" className="text-lg font-medium" onClick={closeMenu}>
                Shop
              </Link>
              <Link href="/about" className="text-lg font-medium" onClick={closeMenu}>
                About Us
              </Link>
              <div className="flex flex-col gap-2 mt-4">
                <ThemeSwitcher />
                <Button variant="ghost" asChild>
                  <Link href="/login" onClick={closeMenu}>Log In</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup" onClick={closeMenu}>Sign Up</Link>
                </Button>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
      <FindPanditDialog isOpen={isFindPanditOpen} onOpenChange={setIsFindPanditOpen} />
    </header>
  );
}
