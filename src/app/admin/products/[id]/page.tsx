import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { AdminProductForm } from '@/components/admin-product-form';
export default async function EditProduct({params}:{params:Promise<{id:string}>}) {
  const {id}=await params;
  const [product,categories]=await Promise.all([prisma.product.findUnique({where:{id}}),prisma.category.findMany({orderBy:{name:'asc'}})]);
  if(!product)notFound();
  return <><div className="admin-title"><div><span className="eyebrow lime-text">PRODUCT / EDIT</span><h1>{product.name}</h1><p>Изменить данные существующего товара.</p></div><Link href="/admin/products" className="button button-outline"><ArrowLeft size={17}/> К списку</Link></div><div className="admin-panel"><AdminProductForm categories={categories} product={product}/></div></>;
}
