import { getPoojaProducts } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart } from 'lucide-react';

export default async function ProductsPage() {
  const products = await getPoojaProducts();

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Card className="mb-8 bg-secondary/30">
        <CardHeader>
          <div className="flex items-center gap-4">
            <ShoppingCart className="w-10 h-10 text-primary" />
            <div>
              <CardTitle className="text-3xl font-headline">Pooja Essentials</CardTitle>
              <CardDescription className="text-lg">
                Everything you need for your spiritual practices and ceremonies.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
