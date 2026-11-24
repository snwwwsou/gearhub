import Link from 'next/link';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { ProductCard } from '@/components/product-card';
import { Prisma } from '@prisma/client';
export const dynamic='force-dynamic';
export const metadata={title:'Каталог'};
type Params={q?:string;category?:string;sort?:string};
export default async function Catalog({searchParams}:{searchParams:Promise<Params>}) {
  const {q='',category='',sort='new'}=await searchParams;
  const categories=await prisma.category.findMany({orderBy:{name:'asc'}});
  const where:Prisma.ProductWhereInput={published:true,...(q.trim()?{OR:[{name:{contains:q.trim(),mode:'insensitive'}},{description:{contains:q.trim(),mode:'insensitive'}}]}:{}),...(category?{category:{slug:category}}:{})};
  const orderBy:Prisma.ProductOrderByWithRelationInput=sort==='price-asc'?{priceKopecks:'asc'}:sort==='price-desc'?{priceKopecks:'desc'}:sort==='name'?{name:'asc'}:{createdAt:'desc'};
  const products=await prisma.product.findMany({where,include:{category:true},orderBy});
  const href=(slug:string)=>`/catalog?${new URLSearchParams({...((q)?{q}:{}),...(slug?{category:slug}:{}),...(sort!=='new'?{sort}:{})})}`;
  return <div className="shell listing-page"><div className="breadcrumbs"><Link href="/">Главная</Link><span>/</span>Каталог</div><div className="listing-head"><div><span className="eyebrow lime-text">DISCOVER / GEARHUB</span><h1 className="page-title">ТВОЁ <em>ОБОРУДОВАНИЕ.</em></h1><p>Подбери детали, которые определяют твой стиль.</p></div><b className="result-count">{products.length.toString().padStart(2,'0')} <span>ТОВАРОВ</span></b></div>
    <form action="/catalog" className="catalog-toolbar"><div className="search-field"><Search size={19}/><input name="q" defaultValue={q} placeholder="Поиск оборудования..." aria-label="Поиск товаров"/></div>{category&&<input type="hidden" name="category" value={category}/>}<label className="sort-field"><SlidersHorizontal size={18}/><select name="sort" defaultValue={sort} aria-label="Сортировка"><option value="new">Новинки</option><option value="price-asc">Сначала дешевле</option><option value="price-desc">Сначала дороже</option><option value="name">По названию</option></select></label><button className="button button-primary" type="submit">Найти</button></form>
    <div className="catalog-layout"><aside className="catalog-sidebar"><div className="aside-title">КАТЕГОРИИ</div><div className="filter-links"><Link href={href('')} className={!category?'selected':''}>Все товары</Link>{categories.map(c=><Link href={href(c.slug)} className={category===c.slug?'selected':''} key={c.id}>{c.name}</Link>)}</div>{(q||category)&&<Link href="/catalog" className="clear-filters"><X size={14}/> Сбросить фильтры</Link>}<div className="sidebar-hint"><span>GEARHUB SELECT</span><b>Найди свой следующий уровень.</b><span className="lime-text">GEAR UP ↗</span></div></aside><div>{products.length?<div className="product-grid catalog-products">{products.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><Search size={40}/><h2>Ничего не найдено</h2><p>Попробуй изменить запрос или категорию.</p><Link className="button button-outline" href="/catalog">Показать всё</Link></div>}</div></div></div>;
}
