import { ShieldCheck, ShoppingCart } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  return (
    <header className="bg-primary text-primary-foreground py-2 border-b-2 border-primary">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-2">
             <ShieldCheck className="h-10 w-10 text-accent" />
             <h1 className="text-2xl font-bold hidden sm:block">P4IM0Ncommerce</h1>
          </div>
          <div className="flex-1 max-w-2xl">
            <Input 
              placeholder="Buscar productos, marcas y más..."
              className="bg-primary-foreground text-primary focus:bg-white"
            />
          </div>
          <nav className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:inline-flex">Mis Compras</Button>
            <Button variant="ghost" className="hidden md:inline-flex">Favoritos</Button>
            <Button variant="ghost" size="icon">
              <ShoppingCart />
            </Button>
            <ThemeToggle />
          </nav>
        </div>
         <div className="text-xs mt-2">
          Laboratorio de Entrenamiento en Inyección SQL (en la cláusula WHERE que permite la recuperación de datos ocultos)
        </div>
      </div>
    </header>
  );
}
