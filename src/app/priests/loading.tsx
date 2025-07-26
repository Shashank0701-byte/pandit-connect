import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function PriestsLoading() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="font-headline">Find a Pandit</CardTitle>
              <CardDescription>
                Loading priests...
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="max-w-xl">
                 <Skeleton className="h-10 w-full" />
              </div>
            </CardContent>
          </Card>
    
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
                <Card key={i} className="flex flex-col h-full overflow-hidden">
                    <CardHeader className="p-0">
                        <Skeleton className="aspect-square w-full" />
                    </CardHeader>
                    <CardContent className="p-4 flex-grow">
                        <Skeleton className="h-6 w-3/4 mb-2" />
                        <Skeleton className="h-4 w-1/2 mb-2" />
                        <div className="mt-2 flex flex-wrap gap-1">
                           <Skeleton className="h-5 w-16" />
                           <Skeleton className="h-5 w-20" />
                        </div>
                    </CardContent>
                    <CardContent className="p-4 pt-0 mt-auto grid grid-cols-2 gap-2">
                        <Skeleton className="h-9 w-full" />
                        <Skeleton className="h-9 w-full" />
                    </CardContent>
                </Card>
            ))}
          </div>
        </div>
      );
}
