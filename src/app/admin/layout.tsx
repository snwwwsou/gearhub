import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { BarChart3, Boxes, FolderTree, MessageSquareText, Package, Users } from 'lucide-react';
import { currentUser } from '@/lib/auth';
export const dynamic='force-dynamic';
const menu=[{href:'/admin',name:'Обзор',icon:BarChart3},{href:'/admin/products',name:'Товары',icon:Boxes},{href:'/admin/categories',name:'Категории',icon:FolderTree},{href:'/admin/orders',name:'Заказы',icon:Package},{href:'/admin/users',name:'Пользователи',icon:Users},{href:'/admin/reviews',name:'Отзывы',icon:MessageSquareText}];
export default async function AdminLayout({children}:{children:React.ReactNode}) {
  const user=await currentUser();if(!user)redirect('/login');if(user.role!=='ADMIN')notFound();
  return <div className="shell admin-layout"><aside className="admin-nav"><span className="eyebrow lime-text">GEARHUB / CONTROL PANEL</span><h2>Управление</h2><nav>{menu.map(m=><Link key={m.href} href={m.href}><m.icon size={17}/>{m.name}</Link>)}</nav><span className="admin-nav-bottom">Авторизован: {user.email}</span></aside><div className="admin-main">{children}</div></div>;
}
