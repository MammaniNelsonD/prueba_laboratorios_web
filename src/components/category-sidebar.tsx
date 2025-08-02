import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { getCategoryIcon } from '@/lib/data';

interface CategorySidebarProps {
  categories: string[];
  activeCategory: string | null;
}

export function CategorySidebar({ categories, activeCategory }: CategorySidebarProps) {
  return (
    <Card className="shadow-lg border-none">
      <CardHeader>
        <CardTitle className="font-headline text-lg">Categorías</CardTitle>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex flex-col gap-2">
          <Link href="/" passHref>
            <Button
              variant={activeCategory === 'all' ? 'secondary' : 'ghost'}
              className={cn(
                "w-full justify-start text-base",
                activeCategory === 'all' && 'font-bold'
              )}
              asChild={false}
            >
              Todas
            </Button>
          </Link>
          {categories.map((category) => {
            const Icon = getCategoryIcon(category);
            return (
              <Link key={category} href={`/?categoria=${encodeURIComponent(category)}`} passHref>
                <Button
                  variant={activeCategory === category ? 'secondary' : 'ghost'}
                  className={cn(
                    "w-full justify-start text-base",
                    activeCategory === category && 'font-bold'
                  )}
                  asChild={false}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {category}
                </Button>
              </Link>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
