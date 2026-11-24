import Link from 'next/link';
import { redirect } from 'next/navigation';
import { Package, UserRound } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@/lib/auth';
import { formatDate, orderNumber, rub, statuses } from '@/lib/money';
export const dynamic='force-dynamic';
export const metadata={title:'Личный кабинет'};
export default async function Account({searchParams}:{searchParams:Promise<{order?:string}>}) {
  const user=await currentUser();if(!user)redirect('/login?next=/account');
  const orders=await prisma.order.findMany({where:{userId:user.id},include:{items:{include:{product:{select:{slug:true}}}}},orderBy:{createdAt:'desc'}});
  const {order}=await searchParams;
  return <div className="shell content-page"><div className="eyebrow lime-text">MY ACCOUNT / GEARHUB</div><h1 className="page-title">ЛИЧНЫЙ <em>КАБИНЕТ.</em></h1><div className="account-head"><div className="avatar"><UserRound size={30}/></div><div><b>{user.name}</b><span>{user.email}</span></div><form action="/api/auth/logout" method="post"><button className="button button-outline">Выйти</button></form></div>{order&&<div className="success-message">Заказ {orderNumber(order)} успешно создан! Его статус можно отслеживать ниже.</div>}<div className="section-heading compact"><div><span className="eyebrow lime-text">ИСТОРИЯ</span><h2>Мои <i>заказы.</i></h2></div><b>{orders.length} шт.</b></div><div className="order-list">{orders.length?orders.map(o=><article className="order-card" key={o.id}><div className="order-card-top"><div><span className="eyebrow muted">{formatDate(o.createdAt)}</span><h3>{orderNumber(o.id)}</h3></div><span className={`status status-${o.status.toLowerCase()}`}>{statuses[o.status]}</span></div><div className="order-items">{o.items.map(i=><div key={i.id}><Link href={`/product/${i.product.slug}`}>{i.nameSnapshot}</Link><span>{i.quantity} × {rub(i.priceKopecksSnapshot)}</span>{o.status==='DELIVERED'&&<Link className="lime-text" href={`/product/${i.product.slug}#reviews`}>Оценить ↗</Link>}</div>)}</div><div className="order-total">ИТОГО <b>{rub(o.totalKopecks)}</b></div></article>):<div className="empty-state"><Package size={40}/><h2>Заказов пока нет</h2><p>Самое время собрать свой первый сетап.</p><Link className="button button-primary" href="/catalog">К покупкам →</Link></div>}</div></div>;
}
