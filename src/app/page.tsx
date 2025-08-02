import type { NextPage } from 'next';
import { getProducts, getCategories, Product } from '@/lib/data';
import { ProductCard } from '@/components/product-card';
import { CategorySidebar } from '@/components/category-sidebar';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { LabInstructions } from '@/components/lab-instructions';

const P4McommercePage: NextPage<{ searchParams: { [key: string]: string | string[] | undefined } }> = ({ searchParams }) => {
  const selectedCategoria = typeof searchParams.categoria === 'string' ? searchParams.categoria : 'all';
  const products = getProducts(selectedCategoria === 'all' ? null : selectedCategoria);
  const categories = getCategories();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-body">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1 lg:sticky lg:top-8 self-start">
            <CategorySidebar categories={categories} activeCategory={selectedCategoria} />
            <div className="mt-8">
              <LabInstructions />
            </div>
          </aside>
          <div className="lg:col-span-3">
            {products.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center py-20 bg-card rounded-lg shadow-sm">
                <p className="text-lg font-medium text-muted-foreground">No se encontraron productos en esta categoría.</p>
                <p className="text-sm text-muted-foreground mt-2">Intenta seleccionar otra categoría o revisa el objetivo del laboratorio.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default P4McommercePage;
