import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Sprout, Handshake, Globe, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
         <Image 
            src="https://placehold.co/1600x800.png"
            alt="Sacred river ceremony"
            layout="fill"
            objectFit="cover"
            className="absolute inset-0 z-0 opacity-40"
            data-ai-hint="sacred river ceremony"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent z-10"></div>
        <div className="relative z-20 container px-4 md:px-6">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-foreground">Connecting Faith and Tradition</h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground">
            Bridging the gap between devotees and authentic spiritual guidance in the digital age.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm font-semibold text-primary">Our Mission</div>
              <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">
                Making Sacred Rituals Accessible to All
              </h2>
              <p className="text-muted-foreground text-lg">
                PanditConnect was born from a desire to preserve ancient traditions and make them accessible to everyone, everywhere. We believe that spiritual guidance is a cornerstone of a fulfilling life, and finding a trusted pandit should be simple, transparent, and respectful.
              </p>
              <p className="text-muted-foreground">
                Our platform is more than just a directory; it's a community built on trust, authenticity, and a shared reverence for sacred practices. We meticulously verify every pandit to ensure they possess the knowledge, experience, and integrity to guide you through your spiritual journey.
              </p>
            </div>
            <div>
              <Image 
                src="https://placehold.co/600x600.png"
                alt="Pandit performing a ritual"
                width={600}
                height={600}
                className="rounded-xl shadow-lg"
                data-ai-hint="priest performing ritual"
              />
            </div>
          </div>
        </div>
      </section>

       {/* Our Values Section */}
      <section className="py-16 md:py-24 bg-secondary/50">
        <div className="container px-4 md:px-6">
           <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">Our Core Values</h2>
              <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl">
                The principles that guide our every decision and define our commitment to you.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                <Card className="p-6 text-center space-y-3 hover:shadow-lg hover:-translate-y-1 transition-transform">
                   <ShieldCheck className="w-12 h-12 mx-auto text-primary" />
                   <h3 className="text-xl font-headline font-semibold">Authenticity</h3>
                   <p className="text-muted-foreground text-sm">We are committed to upholding the sanctity of rituals by connecting you with verified, knowledgeable, and experienced pandits.</p>
                </Card>
                 <Card className="p-6 text-center space-y-3 hover:shadow-lg hover:-translate-y-1 transition-transform">
                   <Globe className="w-12 h-12 mx-auto text-primary" />
                   <h3 className="text-xl font-headline font-semibold">Accessibility</h3>
                   <p className="text-muted-foreground text-sm">Our platform leverages technology to make spiritual services available to devotees across geographical boundaries.</p>
                </Card>
                 <Card className="p-6 text-center space-y-3 hover:shadow-lg hover:-translate-y-1 transition-transform">
                   <Handshake className="w-12 h-12 mx-auto text-primary" />
                   <h3 className="text-xl font-headline font-semibold">Community</h3>
                   <p className="text-muted-foreground text-sm">We foster a supportive community where users can share experiences, leave reviews, and build lasting spiritual connections.</p>
                </Card>
                 <Card className="p-6 text-center space-y-3 hover:shadow-lg hover:-translate-y-1 transition-transform">
                   <Sprout className="w-12 h-12 mx-auto text-primary" />
                   <h3 className="text-xl font-headline font-semibold">Respect</h3>
                   <p className="text-muted-foreground text-sm">We cultivate an environment of deep respect for all traditions, pandits, and the spiritual needs of our users.</p>
                </Card>
            </div>
        </div>
      </section>

      {/* Team Section (Placeholder) */}
      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight font-headline sm:text-4xl">Meet Our Team</h2>
            <p className="max-w-3xl mx-auto text-muted-foreground md:text-xl">
              The passionate individuals dedicated to bringing PanditConnect to life.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center space-y-3">
              <Avatar className="w-32 h-32 mx-auto border-4 border-primary/50 shadow-md">
                <AvatarImage src="https://placehold.co/200x200.png" data-ai-hint="male founder portrait" />
                <AvatarFallback>AK</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold font-headline">Akash Sharma</h3>
              <p className="text-primary text-sm">Founder & CEO</p>
            </div>
             <div className="text-center space-y-3">
              <Avatar className="w-32 h-32 mx-auto border-4 border-primary/50 shadow-md">
                <AvatarImage src="https://placehold.co/200x200.png" data-ai-hint="female developer portrait" />
                <AvatarFallback>P</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold font-headline">Priya Mehta</h3>
              <p className="text-primary text-sm">Lead Developer</p>
            </div>
             <div className="text-center space-y-3">
              <Avatar className="w-32 h-32 mx-auto border-4 border-primary/50 shadow-md">
                <AvatarImage src="https://placehold.co/200x200.png" data-ai-hint="community manager portrait" />
                <AvatarFallback>RG</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold font-headline">Rohan Gupta</h3>
              <p className="text-primary text-sm">Community Manager</p>
            </div>
             <div className="text-center space-y-3">
              <Avatar className="w-32 h-32 mx-auto border-4 border-primary/50 shadow-md">
                <AvatarImage src="https://placehold.co/200x200.png" data-ai-hint="spiritual advisor portrait" />
                <AvatarFallback>SD</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold font-headline">Shastriji Dave</h3>
              <p className="text-primary text-sm">Spiritual Advisor</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
