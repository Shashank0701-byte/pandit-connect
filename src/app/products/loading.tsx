import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProductsLoading() {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <Card className="mb-8 bg-secondary/30">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Skeleton className="w-10 h-10 rounded-full" />
                        <div>
                            <Skeleton className="h-8 w-64 mb-2" />
                            <Skeleton className="h-5 w-80" />
                        </div>
                    </div>
                </CardHeader>
            </Card>

            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {[...Array(10)].map((_, i) => (
                    <Card key={i} className="flex flex-col h-full overflow-hidden">
                        <Skeleton className="aspect-square w-full" />
                        <div className="p-3 flex-grow">
                             <Skeleton className="h-5 w-3/4 mb-2" />
                             <Skeleton className="h-6 w-1/2" />
                        </div>
                        <div className="p-2 pt-0">
                            <Skeleton className="h-9 w-full" />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
