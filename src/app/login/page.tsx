import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
export const metadata={title:'Вход'};
export default async function Login({searchParams}:{searchParams:Promise<{error?:string;next?:string}>}) {
  if(await currentUser())redirect('/account');const {error,next}=await searchParams;
  return <div className="shell auth-wrap"><div className="auth-aside"><span className="eyebrow lime-text">WELCOME BACK</span><h1>НАСТРОЙСЯ<br/><em>НА ПОБЕДУ.</em></h1><p>Твой сетап начинается с правильного выбора.</p><span className="auth-aside-footer">GEARHUB / AUTHENTICATION 001</span></div><div className="auth-panel"><span className="eyebrow lime-text">С ВОЗВРАЩЕНИЕМ</span><h2>Войти в аккаунт</h2><p>Заказы и отзывы всегда под рукой.</p>{error&&<p className="error-message">Неверный email или пароль.</p>}<form method="post" action="/api/auth/login" className="stack-form"><input type="hidden" name="next" value={next?.startsWith('/')&&!next.startsWith('//')?next:'/account'}/><label>Email<input type="email" name="email" autoComplete="email" required placeholder="you@example.com"/></label><label>Пароль<input type="password" name="password" autoComplete="current-password" required placeholder="••••••••"/></label><button className="button button-primary button-full">Войти →</button></form><p className="auth-switch">Нет аккаунта? <Link href="/register">Зарегистрироваться</Link></p></div></div>;
}
