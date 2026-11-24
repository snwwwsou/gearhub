'use client';
import { useState } from 'react';
import { Check, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from './cart-provider';
export function AddToCartButton({ productId, disabled=false, full=false }: {productId:string;disabled?:boolean;full?:boolean}) {
  const {add}=useCart(); const [added,setAdded]=useState(false);
  return <button type="button" disabled={disabled} className={`button button-primary ${full?'button-full':''}`} onClick={()=>{add(productId);setAdded(true);setTimeout(()=>setAdded(false),1400);}}>
    {added?<Check size={18}/>:full?<ShoppingBag size={18}/>:<Plus size={19}/>} {added?'Добавлено':disabled?'Нет в наличии':full?'Добавить в корзину':'В корзину'}
  </button>;
}
