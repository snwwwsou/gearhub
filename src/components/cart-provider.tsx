'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type CartLine = { productId: string; quantity: number };
type CartContextValue = { items: CartLine[]; loaded: boolean; count: number; add: (id:string) => void; setQuantity: (id:string, qty:number) => void; remove: (id:string) => void; clear: () => void };
const KEY = 'gearhub_cart_v1';
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartLine[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    try { const stored = JSON.parse(localStorage.getItem(KEY) || '[]'); if (Array.isArray(stored)) setItems(stored.filter(x => typeof x.productId === 'string' && Number.isInteger(x.quantity) && x.quantity > 0).slice(0,50)); } catch { /* invalid stored cart */ }
    setLoaded(true);
  }, []);
  useEffect(() => { if (loaded) localStorage.setItem(KEY, JSON.stringify(items)); }, [items, loaded]);
  const add = useCallback((id:string) => setItems(previous => previous.some(i => i.productId === id) ? previous.map(i=>i.productId===id ? {...i, quantity:Math.min(99,i.quantity+1)} : i) : [...previous, {productId:id,quantity:1}]), []);
  const setQuantity = useCallback((id:string,qty:number) => setItems(previous => previous.map(i => i.productId===id ? {...i,quantity:Math.min(99, Math.max(1,qty))}:i)),[]);
  const remove = useCallback((id:string) => setItems(previous=>previous.filter(i=>i.productId!==id)),[]);
  const clear = useCallback(()=>setItems([]),[]);
  const count = items.reduce((sum,i)=>sum+i.quantity,0);
  const value = useMemo(()=>({items,loaded,count,add,setQuantity,remove,clear}),[items,loaded,count,add,setQuantity,remove,clear]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
export function useCart() { const context=useContext(CartContext); if(!context) throw new Error('CartProvider missing'); return context; }
