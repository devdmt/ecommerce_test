export interface Product {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  imageUrl: string;
  category: string;
}

export const products: Product[] = [
  {
    id: 'lipstick-velvet-rose',
    name: 'Velvet Rose Lipstick',
    description: 'Matte, highly pigmented lipstick with a velvety finish.',
    priceCents: 1299,
    imageUrl:
      'https://images.unsplash.com/photo-1617038260897-3dd0e99f0e90?q=80&w=1200&auto=format&fit=crop',
    category: 'Makeup',
  },
  {
    id: 'serum-vitc-glow',
    name: 'Vitamin C Glow Serum',
    description: 'Brightening serum with 15% vitamin C for a radiant complexion.',
    priceCents: 2499,
    imageUrl:
      'https://images.unsplash.com/photo-1612100452389-406d3f50b1f5?q=80&w=1200&auto=format&fit=crop',
    category: 'Skincare',
  },
  {
    id: 'hydrating-moisturizer',
    name: 'Deep Hydration Moisturizer',
    description: 'Lightweight daily moisturizer with hyaluronic acid.',
    priceCents: 1899,
    imageUrl:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=1200&auto=format&fit=crop',
    category: 'Skincare',
  },
  {
    id: 'lengthening-mascara',
    name: 'Lengthening Mascara',
    description: 'Smudge-proof mascara for bold, extended lashes.',
    priceCents: 1499,
    imageUrl:
      'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?q=80&w=1200&auto=format&fit=crop',
    category: 'Makeup',
  },
  {
    id: 'soft-matte-foundation',
    name: 'Soft Matte Foundation',
    description: 'Buildable coverage with a natural soft-matte finish.',
    priceCents: 2999,
    imageUrl:
      'https://images.unsplash.com/photo-1556228453-efd1e0a8f9c5?q=80&w=1200&auto=format&fit=crop',
    category: 'Makeup',
  },
  {
    id: 'floral-parfum',
    name: 'Floral Bouquet Eau de Parfum',
    description: 'Long-lasting floral fragrance with jasmine and peony notes.',
    priceCents: 5499,
    imageUrl:
      'https://images.unsplash.com/photo-1612307654322-1e3a8cc5f7ae?q=80&w=1200&auto=format&fit=crop',
    category: 'Fragrance',
  },
];

export function formatPrice(priceCents: number): string {
  return `$${(priceCents / 100).toFixed(2)}`;
}


