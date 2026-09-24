'use client';
import Image from 'next/image';
import Slider from 'react-slick';
const banners=[{src:'/banners/banner1.jpg',alt:'Especial para os pais'},{src:'/banners/banner3.jpg',alt:'Desconto em remédios populares'},{src:'/banners/banner4.jpg',alt:'Desconto em cuidados de saúde'}];
export default function BannersTop(){const settings={dots:true,infinite:true,speed:500,slidesToShow:1,slidesToScroll:1,autoplay:true,autoplaySpeed:5500,arrows:false,pauseOnHover:true};return <section aria-label="Ofertas em destaque" className="site-container py-5"><div className="overflow-hidden rounded-2xl bg-[var(--brand-soft)] shadow-sm"><Slider {...settings}>{banners.map(b=><div key={b.src} className="relative aspect-[16/5] min-h-[190px]"><Image src={b.src} alt={b.alt} fill priority={b.src.includes('banner1')} sizes="(max-width: 1240px) 100vw, 1240px" className="object-cover"/></div>)}</Slider></div></section>}
