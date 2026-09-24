'use client';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, CircleUserRound, FileText, MapPin, Menu, Search, ShoppingCart } from 'lucide-react';
import { useCart } from '../cart/context/CartContext';

const categories=['Medicamentos','Vitaminas','Beleza','Mamãe e bebê','Cuidados diários'];
export default function Navbar(){
 const {state}=useCart(); const total=state.items.reduce((sum,item)=>sum+item.quantity,0);
 const search=(event:React.FormEvent<HTMLFormElement>)=>{event.preventDefault();const query=String(new FormData(event.currentTarget).get('q')||'').trim();if(query)window.location.href=`/#produtos?q=${encodeURIComponent(query)}`};
 return <header className="sticky top-0 z-50 bg-white shadow-[0_2px_16px_rgba(23,50,47,.08)]">
  <div className="bg-[var(--brand-dark)] text-xs text-white"><div className="site-container flex h-9 items-center justify-between gap-4"><span className="flex items-center gap-1.5"><MapPin size={14}/>Entregamos em Inhumas e região</span><span className="hidden sm:block">Ofertas exclusivas no site • Compra segura</span></div></div>
  <div className="site-container grid grid-cols-[auto_1fr_auto] items-center gap-3 py-3 lg:gap-8">
   <Link href="/" aria-label="Ir para a página inicial"><Image src="/logo/Logo.png" alt="Farmácia Faustino" width={185} height={74} priority className="h-auto w-[130px] sm:w-[165px]"/></Link>
   <form onSubmit={search} className="relative col-span-3 row-start-2 lg:col-span-1 lg:row-start-auto"><input name="q" aria-label="Buscar produtos" placeholder="O que você está procurando?" className="focus-ring h-12 w-full rounded-xl border border-[var(--line)] bg-[#f4f7f6] px-4 pr-14 text-sm outline-none transition focus:border-[var(--brand)] focus:bg-white"/><button aria-label="Buscar" className="focus-ring absolute right-1.5 top-1.5 flex h-9 w-10 items-center justify-center rounded-lg bg-[var(--brand)] text-white"><Search size={20}/></button></form>
   <div className="flex items-center justify-end gap-2 sm:gap-4"><button className="hidden items-center gap-2 rounded-lg p-2 text-left hover:bg-[var(--brand-soft)] sm:flex"><CircleUserRound size={25} className="text-[var(--brand)]"/><span className="text-xs leading-tight"><b className="block text-sm">Boas-vindas!</b>Entrar ou cadastrar</span></button><Link href="/cart" className="focus-ring relative flex h-11 w-11 items-center justify-center rounded-full bg-[var(--brand-soft)] text-[var(--brand-dark)]" aria-label={`Carrinho com ${total} itens`}><ShoppingCart size={23}/>{total>0&&<span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-[var(--orange)] px-1 text-[11px] font-bold text-white">{total}</span>}</Link></div>
  </div>
  <nav className="border-t border-[var(--line)]"><div className="site-container flex h-11 items-center gap-5 overflow-x-auto whitespace-nowrap text-sm font-semibold [scrollbar-width:none]"><button className="flex items-center gap-2 text-[var(--brand-dark)]"><Menu size={19}/>Todas as categorias<ChevronDown size={15}/></button>{categories.map(c=><Link key={c} href={`/#${c.toLowerCase().replaceAll(' ','-')}`} className="hover:text-[var(--brand)]">{c}</Link>)}<Link href="/#servicos" className="ml-auto hidden items-center gap-1.5 text-[var(--orange-dark)] lg:flex"><FileText size={17}/>Envie sua receita</Link></div></nav>
 </header>;
}
