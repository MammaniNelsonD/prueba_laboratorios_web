import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-card border-t mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="font-bold mb-2">Comprar</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Ofertas del día</Link></li>
              <li><Link href="#" className="hover:underline">Tiendas oficiales</Link></li>
              <li><Link href="#" className="hover:underline">Categorías</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Acerca de</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">P4IM0Ncommerce</Link></li>
              <li><Link href="#" className="hover:underline">Inversores</Link></li>
              <li><Link href="#" className="hover:underline">Términos y condiciones</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Ayuda</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Comprar</Link></li>
              <li><Link href="#" className="hover:underline">Vender</Link></li>
              <li><Link href="#" className="hover:underline">Resolución de problemas</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-2">Redes sociales</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="#" className="hover:underline">Twitter</Link></li>
              <li><Link href="#" className="hover:underline">Facebook</Link></li>
              <li><Link href="#" className="hover:underline">Instagram</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t pt-4 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} P4IM0Ncommerce SQLi Lab. Este es un sitio de demostración.</p>
          <p>Creado con fines educativos para demostrar vulnerabilidades de seguridad.</p>
        </div>
      </div>
    </footer>
  );
}
