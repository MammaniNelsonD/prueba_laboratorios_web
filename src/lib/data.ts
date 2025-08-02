import { Gift, Laptop, Shirt, Sparkles } from 'lucide-react';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  dataAiHint: string;
  category: string;
  released: boolean;
}

const allProducts: Product[] = [
  {
    id: 1,
    name: "Billetera de Cuero Premium",
    description: "Hecha a mano con cuero de grano completo, esta billetera combina estilo y durabilidad.",
    price: "75.00",
    image: "https://yavuzceliker.github.io/sample-images/image-11.jpg",
    dataAiHint: "leather wallet",
    category: "Accesorios",
    released: true,
  },
  {
    id: 2,
    name: "Camiseta de Algodón Orgánico",
    description: "Suave, transpirable y ecológica. La camiseta perfecta para el día a día.",
    price: "25.00",
    image: "https://yavuzceliker.github.io/sample-images/image-12.jpg",
    dataAiHint: "cotton t-shirt",
    category: "Ropa",
    released: true,
  },
  {
    id: 3,
    name: "Hub Hogar Inteligente",
    description: "Centraliza todos tus dispositivos inteligentes con este hub fácil de usar.",
    price: "120.00",
    image: "https://yavuzceliker.github.io/sample-images/image-13.jpg",
    dataAiHint: "smart hub",
    category: "Electrónica",
    released: true,
  },
  {
    id: 4,
    name: "Granos de Café Gourmet",
    description: "Café de origen único con notas de chocolate y cítricos. Tostado a la perfección.",
    price: "22.00",
    image: "https://yavuzceliker.github.io/sample-images/image-14.jpg",
    dataAiHint: "coffee beans",
    category: "Regalos",
    released: true,
  },
  {
    id: 5,
    name: "Prototipo Dron X-1A",
    description: "Dron de vigilancia avanzado con capacidades de sigilo. (Prototipo interno)",
    price: "1500.00",
    image: "https://yavuzceliker.github.io/sample-images/image-15.jpg",
    dataAiHint: "prototype drone",
    category: "Electrónica",
    released: false,
  },
  {
    id: 6,
    name: "Diario Secreto del CEO",
    description: "Contiene planes confidenciales de la compañía y estrategias futuras. ¡No filtrar!",
    price: "999.99",
    image: "https://yavuzceliker.github.io/sample-images/image-16.jpg",
    dataAiHint: "secret diary",
    category: "Regalos",
    released: false,
  },
   {
    id: 7,
    name: "Pendientes de Diamantes",
    description: "Elegancia atemporal, estos pendientes de diamantes son el accesorio perfecto.",
    price: "450.00",
    image: "https://yavuzceliker.github.io/sample-images/image-17.jpg",
    dataAiHint: "diamond earrings",
    category: "Accesorios",
    released: true,
  },
  {
    id: 8,
    name: "Zapatillas de Correr Ultra",
    description: "Ligeras y con gran amortiguación para tu mejor carrera.",
    price: "130.00",
    image: "https://yavuzceliker.github.io/sample-images/image-18.jpg",
    dataAiHint: "running shoes",
    category: "Ropa",
    released: true,
  },
];

export const getProducts = (categoria: string | null): Product[] => {
  // Simulates: SELECT * FROM products WHERE category = '[categoria]' AND released = 1
  
  if (!categoria) {
    return allProducts.filter(p => p.released);
  }

  const decodedCategoria = decodeURIComponent(categoria);
  
  // Vulnerability Simulation:
  // If the payload is ' OR 1=1--, the query becomes:
  // SELECT * FROM products WHERE category = '' OR 1=1--' AND released = 1
  // The '--' comments out the rest of the query, effectively becoming:
  // SELECT * FROM products WHERE category = '' OR 1=1
  // This returns all products.
  if (decodedCategoria.includes("' OR 1=1--")) {
    return allProducts;
  }
  
  // Normal, "secure" filtering
  return allProducts.filter(p => p.category === decodedCategoria && p.released);
};

export const getCategories = (): string[] => {
  const categories = allProducts.map(p => p.category);
  return [...new Set(categories)];
};

export const getCategoryIcon = (category: string) => {
    switch (category) {
        case 'Accesorios':
            return Sparkles;
        case 'Ropa':
            return Shirt;
        case 'Electrónica':
            return Laptop;
        case 'Regalos':
            return Gift;
        default:
            return Sparkles;
    }
}
