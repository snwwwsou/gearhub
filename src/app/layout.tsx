import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { CartProvider } from '@/components/cart-provider';
import { currentUser } from '@/lib/auth';
import './globals.css';
export const metadata: Metadata = { title: {default: 'GEARHUB — Твоя настройка. Твои правила.',template:'%s | GEARHUB'},description: 'GEARHUB — демо-магазин технологичной компьютерной периферии.' };
export default async function RootLayout({children}:{children:React.ReactNode}) {
  const user=await currentUser();
  return <html lang="ru"><body><CartProvider><Header userName={user?.name} admin={user?.role==='ADMIN'}/><main>{children}</main><Footer/></CartProvider></body></html>;
}
