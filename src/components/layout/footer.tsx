import Link from 'next/link';
import { Sprout } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container py-12">
        <div className="grid gap-8 grid-cols-1 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Sprout className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg font-headline">PanditConnect</span>
            </Link>
            <p className="text-sm text-muted-foreground">Find your trusted pandit, near you.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-2 font-headline">For Devotees</h4>
            <ul className="space-y-2">
              <li><Link href="/#features" className="text-sm text-muted-foreground hover:text-foreground">Features</Link></li>
              <li><Link href="/priests" className="text-sm text-muted-foreground hover:text-foreground">Find a Pandit</Link></li>
              <li><Link href="/pujas" className="text-sm text-muted-foreground hover:text-foreground">Book a Puja</Link></li>
              <li><Link href="/products" className="text-sm text-muted-foreground hover:text-foreground">Shop</Link></li>
            </ul>
          </div>
           <div>
            <h4 className="font-semibold mb-2 font-headline">For Pandits</h4>
            <ul className="space-y-2">
              <li><Link href="/register-pandit" className="text-sm text-muted-foreground hover:text-foreground">Become a Pandit</Link></li>
               <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Pandit Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-2 font-headline">Company</h4>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} PanditConnect. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
