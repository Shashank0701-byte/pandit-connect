import { getAllPujas } from '@/lib/data';
import { PujaCard } from '@/components/puja-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BookOpenCheck } from 'lucide-react';

export default async function PujasPage() {
  const pujas = await getAllPujas();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Card className="mb-8 bg-secondary/30">
        <CardHeader>
          <div className="flex items-center gap-4">
            <BookOpenCheck className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-3xl font-headline">Pujas and Ceremonies</CardTitle>
              <CardDescription className="text-lg">
                Explore our comprehensive list of sacred rites for every occasion.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {pujas.map((puja) => (
          <PujaCard key={puja.id} puja={puja} />
        ))}
      </div>
    </div>
  );
}
