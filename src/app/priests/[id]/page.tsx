import { getPriestById } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StarRating } from '@/components/star-rating';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Briefcase, CalendarDays, IndianRupee, Languages, MessageSquare, Phone, ScrollText, User, UserCheck } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

type PriestProfilePageProps = {
  params: {
    id: string;
  };
};

export default async function PriestProfilePage({ params }: PriestProfilePageProps) {
  const priest = await getPriestById(params.id);

  if (!priest) {
    notFound();
  }

  const whatsappUrl = `https://wa.me/${priest.whatsappNumber}`;
  const telUrl = `tel:${priest.whatsappNumber}`;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        {/* Left Column */}
        <div className="md:col-span-1 space-y-6">
          <Card className="overflow-hidden shadow-lg">
             <Carousel className="w-full" opts={{ loop: true }}>
              <CarouselContent>
                {priest.images.map((img, index) => (
                   <CarouselItem key={index}>
                      <div className="relative aspect-square">
                        <Image
                          src={img}
                          alt={`${priest.name} - image ${index + 1}`}
                          fill
                          className="object-cover transition-transform duration-500 hover:scale-110"
                          data-ai-hint="hindu priest portrait"
                          priority={index === 0}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                   </CarouselItem>
                ))}
              </CarouselContent>
              {priest.images.length > 1 && (
                <>
                  <CarouselPrevious className="left-4" />
                  <CarouselNext className="right-4" />
                </>
              )}
            </Carousel>
            <CardContent className="p-4 border-t">
              <h1 className="text-2xl font-bold font-headline">{priest.name}</h1>
              <div className="flex items-center gap-2 mt-1">
                <StarRating rating={priest.rating} />
                <span className="text-sm text-muted-foreground">({priest.reviewsCount} reviews)</span>
              </div>
              <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2"><UserCheck className="w-4 h-4 text-primary" />{priest.experience} years of experience</p>
                <p className="flex items-center gap-2"><Languages className="w-4 h-4 text-primary" />Speaks: {priest.languages.join(', ')}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="font-headline text-xl">Contact Pandit</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button asChild className="w-full" size="lg">
                <a href={telUrl}><Phone className="mr-2 h-4 w-4" /> Call Now</a>
              </Button>
              <Button asChild variant="secondary" className="w-full" size="lg">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageSquare className="mr-2 h-4 w-4" /> Send Message</a>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="md:col-span-2">
          <Tabs defaultValue="about" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="about">About</TabsTrigger>
              <TabsTrigger value="services">Services</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            <TabsContent value="about" className="mt-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline">About {priest.name}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{priest.description}</p>
                  <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><ScrollText className="w-5 h-5 text-primary" />Specializations</h3>
                    <div className="flex flex-wrap gap-2">
                      {priest.specializations.map((spec) => (
                        <Badge key={spec} variant="secondary" className="text-sm py-1 px-3">{spec}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="services" className="mt-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline">Services Offered</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {priest.services.map((service) => (
                    <div key={service.name} className="p-4 border rounded-lg bg-background hover:bg-secondary/50 transition-colors shadow-sm">
                       <div className="flex justify-between items-start gap-4">
                         <div>
                            <h4 className="font-semibold">{service.name}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                         </div>
                         <div className="text-right flex-shrink-0">
                           <p className="font-semibold text-primary flex items-center justify-end text-lg"><IndianRupee className="w-4 h-4" />{service.price.toLocaleString('en-IN')}</p>
                           <Button size="sm" className="mt-2">Book Now</Button>
                         </div>
                       </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="reviews" className="mt-6">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="font-headline">User Reviews</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {priest.reviews.map((review, index) => (
                    <div key={index} className="flex gap-4 p-4 rounded-lg bg-secondary/30 border border-secondary">
                      <Avatar>
                        <AvatarFallback><User/></AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex justify-between items-center">
                          <h4 className="font-semibold">{review.reviewerName}</h4>
                          <StarRating rating={review.rating} size="sm" />
                        </div>
                         <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1"><CalendarDays className="w-3 h-3" />{review.date}</p>
                        <p className="text-sm text-muted-foreground mt-2 italic">"{review.comment}"</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
