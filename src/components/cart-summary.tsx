'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '@/components/cart-provider';
import { ProductArt } from '@/components/product-art';
import { rub } from '@/lib/money';

export type CartProduct={id:string;name:string;slug:string;priceKopecks:number;stock:number;accent:string;visual:string;published:boolean};
export function useCartProducts() {
  const {items,loaded}=useCart();const [products,setProducts]=useState<CartProduct[]>([]);const [pending,setPending]=useState(true);
  const ids=items.map(i=>i.productId).join(',');
  useEffect(()=>{if(!loaded)return;let cancelled=false;if(!ids){setProducts([]);setPending(false);return;}setPending(true);fetch(`/api/products?ids=${encodeURIComponent(ids)}`,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Ошибка загрузки');return r.json();}).then(data=>{if(!cancelled)setProducts(data.products);}).catch(()=>{if(!cancelled)setProducts([]);}).finally(()=>{if(!cancelled)setPending(false);});return()=>{cancelled=true;};},[ids,loaded]);
  const enriched=useMemo(()=>items.map(i=>({...i,product:products.find(p=>p.id===i.productId)})),[items,products]);
  const subtotal=enriched.reduce((sum,i)=>sum+(i.product?.priceKopecks||0)*i.quantity,0);
  const valid=enriched.length>0&&enriched.every(i=>i.product&&i.product.published&&i.product.stock>=i.quantity);
  return {enriched,subtotal,valid,pending:!loaded||pending};
}
export default function CartSummary() {
  const {items,setQuantity,remove}=useCart();const {enriched,subtotal,valid,pending}=useCartProducts();
  return <div className="shell content-page"><div className="breadcrumbs"><Link href="/">Главная</Link><span>/</span>Корзина</div><div className="eyebrow lime-text">SHOPPING / BAG</div><h1 className="page-title">ТВОЯ <em>КОРЗИНА.</em></h1>
    {pending?<div className="empty-state">Загружаем товары...</div>:!items.length?<div className="empty-state"><ShoppingBag size={47}/><h2>Здесь пока пусто</h2><p>Найдём что-нибудь интересное?</p><Link href="/catalog" className="button button-primary">Выбрать товары <ArrowRight size={18}/></Link></div>:<div className="checkout-layout"><div className="cart-items"><div className="aside-title">ТОВАРЫ В КОРЗИНЕ ({items.length})</div>{enriched.map(i=><div className="cart-line" key={i.productId}><div className="cart-line-art">{i.product&&<ProductArt visual={i.product.visual} accent={i.product.accent}/>}</div><div className="cart-line-content"><Link href={i.product?`/product/${i.product.slug}`:'/catalog'} className="cart-line-name">{i.product?.name||'Товар недоступен'}</Link><span className="eyebrow muted">{i.product&&i.product.stock<i.quantity?'Недостаточно в наличии':'GEARHUB SELECT'}</span><strong>{i.product?rub(i.product.priceKopecks):'—'}</strong><div className="quantity-control"><button onClick={()=>setQuantity(i.productId,i.quantity-1)} disabled={i.quantity<=1} aria-label="Уменьшить"><Minus size={15}/></button><span>{i.quantity}</span><button onClick={()=>setQuantity(i.productId,i.quantity+1)} disabled={i.quantity>=99||!!i.product&&i.quantity>=i.product.stock} aria-label="Увеличить"><Plus size={15}/></button></div></div><button onClick={()=>remove(i.productId)} className="icon-danger" aria-label="Удалить товар"><Trash2 size={18}/></button></div>)}<Link href="/catalog" className="text-link"><ArrowLeft size={17}/> Продолжить покупки</Link></div><aside className="summary-panel"><span className="eyebrow lime-text">ЗАКАЗ / SUMMARY</span><h3>Итого</h3><div className="summary-row"><span>Товары ({items.reduce((n,i)=>n+i.quantity,0)} шт.)</span><b>{rub(subtotal)}</b></div><div className="summary-row"><span>Доставка</span><span>Демо</span></div><div className="summary-total"><span>К оплате</span><b>{rub(subtotal)}</b></div><p className="hint">Оплата не производится — это учебный проект.</p>{valid?<Link href="/checkout" className="button button-primary button-full">Оформить заказ <ArrowRight size={18}/></Link>:<span className="error-message">Уберите недоступные позиции или уменьшите количество.</span>}</aside></div>}
  </div>;
}
