import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/auth';
import { CheckoutForm } from '@/components/checkout-form';
export const metadata={title:'Оформление заказа'};
export default async function CheckoutPage(){const user=await currentUser();if(!user)redirect('/login?next=/checkout');return <CheckoutForm name={user.name}/>;}
