'use client';
import ProductCard from './ProductCard';import {Product} from '@/services/productService';
export default function ProductCarousel({products}:{products:Product[]}){return <div className="grid auto-cols-[minmax(210px,1fr)] grid-flow-col gap-4 overflow-x-auto pb-4 [scrollbar-color:var(--brand)_transparent] lg:grid-flow-row lg:grid-cols-5">{products.slice(0,10).map(p=><ProductCard key={p.id} product={p}/>)}</div>}
