import { Card, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function PujasLoading() {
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                    <Card key={i} className="overflow-hidden flex flex-col">
                        <Skeleton className="aspect-video w-full" />
                        <div className="p-4 flex-grow">
                            <Skeleton className="h-6 w-3/4 mb-2" />
                            <Skeleton className="h-4 w-full mb-1" />
                             <Skeleton className="h-4 w-5/6" />
                        </div>
                        <div className="p-4 pt-0 mt-auto flex justify-between items-center">
                           <Skeleton className="h-5 w-24" />
                           <Skeleton className="h-9 w-28" />
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
