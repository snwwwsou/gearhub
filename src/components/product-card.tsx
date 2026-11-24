import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Category, Product } from '@prisma/client';
import { ProductArt } from './product-art';
import { rub } from '@/lib/money';
import { AddToCartButton } from './add-to-cart';
export function ProductCard({product}:{product:Product&{category:Category}}) {
  return <article className="product-card">
    <Link href={`/product/${product.slug}`} className="product-card-visual" aria-label={`Открыть ${product.name}`}>
      {product.oldPriceKopecks && product.oldPriceKopecks > product.priceKopecks && <span className="discount-tag">−{Math.round((1-product.priceKopecks/product.oldPriceKopecks)*100)}%</span>}
      <ProductArt visual={product.visual} accent={product.accent}/>
      <span className="visual-arrow"><ArrowUpRight size={19}/></span>
    </Link>
    <div className="product-card-text"><span className="eyebrow muted">{product.category.name}</span><Link className="product-name" href={`/product/${product.slug}`}>{product.name}</Link>
      <div className="product-bottom"><div className="product-prices"><strong>{rub(product.priceKopecks)}</strong>{product.oldPriceKopecks&&<span>{rub(product.oldPriceKopecks)}</span>}</div><AddToCartButton productId={product.id} disabled={!product.published||product.stock<=0}/></div>
    </div>
  </article>;
}
