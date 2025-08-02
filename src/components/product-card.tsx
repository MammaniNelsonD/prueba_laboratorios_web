import type { Product } from '@/lib/data';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from './ui/separator';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden shadow-sm transition-all duration-300 hover:shadow-lg border-transparent hover:border-ring rounded-lg">
      <div className="relative">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={400}
          className="object-cover w-full aspect-square"
          data-ai-hint={product.dataAiHint}
        />
        {!product.released && (
          <Badge variant="destructive" className="absolute top-3 right-3 text-sm font-bold">
            No Lanzado
          </Badge>
        )}
      </div>
      <Separator />
      <CardContent className="flex-grow p-4 flex flex-col">
        <p className="text-lg font-light flex-grow mb-2">{product.name}</p>
        <p className="text-2xl font-medium">${product.price}</p>
        <p className="text-green-600 font-semibold text-sm">Envío gratis</p>
      </CardContent>
    </Card>
  );
}
