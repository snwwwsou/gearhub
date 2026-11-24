'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Search, ShoppingBag, UserRound, X } from 'lucide-react';
import { useCart } from './cart-provider';
import { useState } from 'react';
export function Header({userName,admin}:{userName?:string;admin:boolean}) {
  const {count}=useCart(); const pathname=usePathname(); const [open,setOpen]=useState(false);
  return <header className="site-header"><div className="shell header-inner">
    <Link href="/" className="logo" onClick={()=>setOpen(false)}><span className="logo-mark">G<span>.</span></span><span>GEAR<span className="lime-text">HUB</span></span></Link>
    <nav className={`main-nav ${open?'mobile-open':''}`} aria-label="Главное меню">
      <Link onClick={()=>setOpen(false)} href="/" className={pathname==='/'?'active':''}>Главная</Link>
      <Link onClick={()=>setOpen(false)} href="/catalog" className={pathname.startsWith('/catalog')?'active':''}>Каталог</Link>
      <Link onClick={()=>setOpen(false)} href="/about" className={pathname==='/about'?'active':''}>О проекте</Link>
      {admin&&<Link onClick={()=>setOpen(false)} href="/admin" className={pathname.startsWith('/admin')?'active':''}>Админка</Link>}
    </nav>
    <div className="header-actions">
      <Link href="/catalog" className="header-icon desktop-icon" aria-label="Поиск"><Search size={19}/></Link>
      <Link href={userName?'/account':'/login'} className="header-icon" title={userName||'Войти'} aria-label="Личный кабинет"><UserRound size={19}/></Link>
      <Link href="/cart" className="header-icon cart-header-icon" aria-label={`Корзина (${count})`}><ShoppingBag size={20}/>{count>0&&<span className="cart-bubble">{count}</span>}</Link>
      <button className="header-icon mobile-menu-button" onClick={()=>setOpen(!open)} aria-label="Открыть меню">{open?<X size={21}/>:<Menu size={21}/>}</button>
    </div>
  </div></header>;
}
