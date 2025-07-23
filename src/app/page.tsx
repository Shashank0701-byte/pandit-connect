import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getPriests } from '@/lib/data';
import { PriestCard } from '@/components/priest-card';
import { MapPin, Search, Sparkles, Star, Users } from 'lucide-react';

export default function Home() {
  const priests = getPriests();

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-amber-50/50">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Find Your Trusted Pandit, Near You
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Connect with experienced and verified priests for all your spiritual needs. Search by location and specialization.
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-2">
                  <form className="flex space-x-2">
                    <Input
                      type="text"
                      placeholder="Enter your location"
                      className="max-w-lg flex-1"
                      aria-label="Location"
                    />
                    <Button type="submit" variant="default">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                  </form>
                  <p className="text-xs text-muted-foreground">
                    Get a list of priests within a 10km radius.
                  </p>
                </div>
              </div>
              <img
                src="https://placehold.co/600x600.png"
                width="600"
                height="600"
                alt="Hero"
                data-ai-hint="hindu priest ceremony"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Why Choose PanditConnect?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We provide a seamless and trustworthy platform to help you find the perfect priest for your religious ceremonies and spiritual guidance.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
              <div className="grid gap-1 text-center">
                <MapPin className="h-8 w-8 mx-auto text-primary"/>
                <h3 className="text-lg font-bold font-headline">Location-Based Search</h3>
                <p className="text-sm text-muted-foreground">
                  Find priests in your vicinity with our easy-to-use location search.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <Sparkles className="h-8 w-8 mx-auto text-primary"/>
                <h3 className="text-lg font-bold font-headline">Verified Profiles</h3>
                <p className="text-sm text-muted-foreground">
                  All priests on our platform are verified for authenticity and experience.
                </p>
              </div>
              <div className="grid gap-1 text-center">
                <Star className="h-8 w-8 mx-auto text-primary"/>
                <h3 className="text-lg font-bold font-headline">Ratings & Reviews</h3>
                <p className="text-sm text-muted-foreground">
                  Make informed decisions with transparent ratings and reviews from other users.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="priests" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Priests Near You
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                Browse profiles, check specializations, and connect with a pandit today.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-12">
              {priests.map((priest) => (
                <PriestCard key={priest.id} priest={priest} />
              ))}
            </div>
            <div className="text-center mt-12">
              <Button asChild>
                <Link href="#">View All Priests</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
