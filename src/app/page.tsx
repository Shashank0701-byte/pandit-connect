import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getPriests, getPoojaProducts, getFeaturedPujas } from '@/lib/data';
import { PriestCard } from '@/components/priest-card';
import { ProductCard } from '@/components/product-card';
import { PujaCard } from '@/components/puja-card';
import { LocationSearch } from '@/components/location-search';
import { MapPin, Sparkles, Star, ShoppingCart, BookOpenCheck, ArrowRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext } from '@/components/ui/carousel';
import { PujaRecommender } from '@/components/puja-recommender';
import Image from 'next/image';

export default async function Home() {
  const priests = (await getPriests()).slice(0, 4); // Get first 4 for the carousel
  const products = (await getPoojaProducts()).slice(0, 5); // Get first 5 for the homepage
  const pujas = (await getFeaturedPujas()).slice(0, 3); // Get first 3 for the homepage

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        <section className="relative w-full py-20 md:py-32 lg:py-40">
          <div className="absolute inset-0 overflow-hidden">
             <Image 
                src="https://placehold.co/1600x900.png"
                alt="Sacred hindu ritual items"
                layout="fill"
                objectFit="cover"
                className="opacity-20"
                data-ai-hint="hindu ritual items"
             />
             <div className="absolute inset-0 animated-gradient"></div>
          </div>
          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-4">
                   <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Your Spiritual Journey Starts Here</div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Find Your Trusted Pandit, Near You
                  </h1>
                  <p className="max-w-[600px] text-muted-foreground md:text-xl">
                    Connect with experienced and verified priests for all your spiritual needs. Search by location and specialization.
                  </p>
                </div>
                <div className="w-full max-w-sm space-y-2">
                  <LocationSearch />
                  <p className="text-xs text-muted-foreground">
                    Get a list of priests within a 10km radius.
                  </p>
                </div>
              </div>
              <Image
                src="https://placehold.co/600x600.png"
                width="600"
                height="600"
                alt="Hero"
                data-ai-hint="hindu priest ceremony"
                className="mx-auto aspect-square overflow-hidden rounded-xl object-cover sm:w-full lg:order-last shadow-2xl"
              />
            </div>
          </div>
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Key Features</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Why Choose PanditConnect?</h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  We provide a seamless and trustworthy platform to help you find the perfect priest for your religious ceremonies and spiritual guidance.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 pt-12">
              <div className="grid gap-2 text-center p-4 rounded-lg hover:bg-secondary transition-all duration-300 hover:scale-105">
                <MapPin className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-lg font-bold font-headline">Location-Based Search</h3>
                <p className="text-sm text-muted-foreground">
                  Find priests in your vicinity with our easy-to-use location search.
                </p>
              </div>
              <div className="grid gap-2 text-center p-4 rounded-lg hover:bg-secondary transition-all duration-300 hover:scale-105">
                <Sparkles className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-lg font-bold font-headline">Verified Profiles</h3>
                <p className="text-sm text-muted-foreground">
                  All priests on our platform are verified for authenticity and experience.
                </p>
              </div>
              <div className="grid gap-2 text-center p-4 rounded-lg hover:bg-secondary transition-all duration-300 hover:scale-105">
                <Star className="h-10 w-10 mx-auto text-primary"/>
                <h3 className="text-lg font-bold font-headline">Ratings & Reviews</h3>
                <p className="text-sm text-muted-foreground">
                  Make informed decisions with transparent ratings and reviews from other users.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="priests" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50 dark:bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Priests Near You
              </h2>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                Browse profiles, check specializations, and connect with a pandit today.
              </p>
            </div>
             <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="w-full max-w-6xl mx-auto pt-12"
            >
              <CarouselContent>
                {priests.map((priest) => (
                  <CarouselItem key={priest.id} className="md:basis-1/2 lg:basis-1/3">
                     <div className="p-2 h-full">
                       <PriestCard priest={priest} />
                     </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="ml-14" />
              <CarouselNext className="mr-14" />
            </Carousel>
            <div className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/priests">View All Priests <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="puja-recommender" className="w-full py-12 md:py-24 lg:py-32">
          <PujaRecommender />
        </section>


        <section id="pujas" className="w-full py-12 md:py-24 lg:py-32 bg-secondary/50 dark:bg-secondary/30">
          <div className="container px-4 md:px-6">
            <div className="space-y-4 text-center">
                <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Sacred Rites</div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline flex items-center justify-center gap-4">
                    <BookOpenCheck className="w-8 h-8 text-primary" />
                    Featured Pujas
                </h2>
                <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                    Explore our curated list of popular pujas and ceremonies. Book a pandit with ease.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
              {pujas.map((puja) => (
                <PujaCard key={puja.id} puja={puja} />
              ))}
            </div>
             <div className="text-center mt-12">
              <Button asChild size="lg">
                <Link href="/pujas">View All Pujas <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="products" className="w-full py-12 md:py-24 lg:py-32">
            <div className="container px-4 md:px-6">
                <div className="space-y-4 text-center">
                    <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Pooja Essentials</div>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline flex items-center justify-center gap-4">
                        <ShoppingCart className="w-8 h-8 text-primary" />
                        Shop for Pooja Items
                    </h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed">
                        Get all your essential items for any puja or ceremony, delivered to your doorstep.
                    </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 pt-12">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
                 <div className="text-center mt-12">
                    <Button asChild size="lg">
                        <Link href="/products">View All Products <ArrowRight className="ml-2 h-4 w-4" /></Link>
                    </Button>
                </div>
            </div>
        </section>

      </main>
    </div>
  );
}
