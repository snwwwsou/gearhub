import Link from 'next/link';
import { ArrowUpRight, Boxes, Package, ShoppingBag, Users } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import { formatDate, rub, orderNumber, statuses } from '@/lib/money';
export default async function AdminOverview(){
  const [products,users,orders,revenues,recent]=await Promise.all([
    prisma.product.count(),prisma.user.count(),prisma.order.count(),prisma.order.aggregate({where:{status:{not:'CANCELLED'}},_sum:{totalKopecks:true}}),prisma.order.findMany({take:6,orderBy:{createdAt:'desc'},include:{user:{select:{name:true}}}})
  ]);
  const cards=[{name:'Товары',count:products,icon:Boxes},{name:'Пользователи',count:users,icon:Users},{name:'Заказы',count:orders,icon:Package},{name:'Сумма заказов',count:rub(revenues._sum.totalKopecks||0),icon:ShoppingBag}];
  return <><div className="admin-title"><div><span className="eyebrow lime-text">DASHBOARD / OVERVIEW</span><h1>Обзор магазина</h1><p>Основные показатели и последние операции.</p></div><Link href="/" className="button button-outline">Открыть магазин <ArrowUpRight size={17}/></Link></div><div className="stat-grid">{cards.map(c=><div key={c.name} className="stat-card"><c.icon size={24}/><span>{c.name}</span><b>{c.count}</b></div>)}</div><div className="admin-panel"><div className="panel-title"><h2>Последние заказы</h2><Link className="text-link" href="/admin/orders">Все заказы <ArrowUpRight size={17}/></Link></div><div className="table-wrap"><table className="admin-table"><thead><tr><th>ЗАКАЗ</th><th>КЛИЕНТ</th><th>ДАТА</th><th>СТАТУС</th><th>СУММА</th></tr></thead><tbody>{recent.map(o=><tr key={o.id}><td>{orderNumber(o.id)}</td><td>{o.user.name}</td><td>{formatDate(o.createdAt)}</td><td><span className={`status status-${o.status.toLowerCase()}`}>{statuses[o.status]}</span></td><td>{rub(o.totalKopecks)}</td></tr>)}</tbody></table>{!recent.length&&<p className="hint">Заказов пока нет.</p>}</div></div></>;
}
