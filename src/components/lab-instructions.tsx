import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { FlaskConical } from 'lucide-react';

export function LabInstructions() {
  return (
    <Accordion type="single" collapsible className="w-full bg-card rounded-lg p-0 shadow-sm border-none">
      <AccordionItem value="item-1" className="border-none">
        <AccordionTrigger className="p-4 font-headline text-base hover:no-underline">
           <div className="flex items-center gap-3">
             <FlaskConical className="h-5 w-5 text-primary" />
             Instrucciones del Laboratorio
           </div>
        </AccordionTrigger>
        <AccordionContent className="p-4 pt-0">
            <div className="space-y-4 text-sm">
                <div>
                    <h3 className="font-semibold text-base font-headline">Objetivo del Laboratorio</h3>
                    <p className="text-muted-foreground mt-1">
                    Este laboratorio tiene una vulnerabilidad de inyección SQL en el filtro de categorías de productos. Para resolverlo, realiza un ataque de inyección SQL que haga que la aplicación muestre todos los productos, incluidos los que no han sido lanzados (marcados como "No Lanzado").
                    </p>
                </div>
                <div>
                    <h3 className="font-semibold text-base font-headline">Pasos para la Explotación</h3>
                    <ol className="list-decimal list-inside space-y-1 text-muted-foreground mt-2">
                    <li>Utilice una herramienta como Burp Suite para interceptar y modificar la solicitud que establece el filtro de categoría de producto.</li>
                    <li>
                        Modificar el parámetro de consulta <code className="font-mono bg-muted p-1 rounded-md text-sm">categoria</code> en la URL, dándole el valor:
                        <pre className="mt-2 p-2 bg-muted rounded-lg text-xs text-foreground overflow-x-auto">
                        <code>{"' OR 1=1--"}</code>
                        </pre>
                    </li>
                    <li>Envíe la solicitud modificada.</li>
                    <li>Verifique que la respuesta ahora contenga productos marcados como "No Lanzado".</li>
                    </ol>
                    <p className="text-xs text-muted-foreground mt-3">
                        La consulta vulnerable simulada es: <br/><code className="font-mono bg-muted p-1 rounded-md">SELECT * FROM products WHERE category = '[payload]' AND released = 1</code>
                    </p>
                </div>
            </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
