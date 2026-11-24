import { NextRequest, NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { currentUser } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { orderSchema } from '@/lib/validators';
import { fail, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req))return fail('Forbidden',403);
  const user=await currentUser();if(!user)return fail('Необходимо войти в аккаунт.',401);
  let body:unknown;try{body=await req.json();}catch{return fail('Некорректный JSON.');}
  const parsed=orderSchema.safeParse(body);if(!parsed.success)return fail('Проверьте контактные данные и товары.');
  const {items,...details}=parsed.data;
  const merged=new Map<string,number>();for(const i of items)merged.set(i.productId,(merged.get(i.productId)||0)+i.quantity);
  if([...merged.values()].some(n=>n>99))return fail('Превышен лимит количества товаров.');
  try{
    const order=await prisma.$transaction(async tx=>{
      const products=await tx.product.findMany({where:{id:{in:[...merged.keys()]},published:true}});
      if(products.length!==merged.size)throw new Error('Один из товаров больше не продаётся.');
      const total=products.reduce((sum,p)=>sum+p.priceKopecks*(merged.get(p.id)||0),0);
      if(total<=0||total>2147483647)throw new Error('Недопустимая сумма заказа.');
      for(const p of products){const count=merged.get(p.id)!;const result=await tx.product.updateMany({where:{id:p.id,published:true,stock:{gte:count}},data:{stock:{decrement:count}}});if(result.count!==1)throw new Error(`Недостаточно товара: ${p.name}`);}
      return tx.order.create({data:{userId:user.id,...details,totalKopecks:total,items:{create:products.map(p=>({productId:p.id,quantity:merged.get(p.id)!,nameSnapshot:p.name,priceKopecksSnapshot:p.priceKopecks}))}}});
    },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});
    return NextResponse.json({orderId:order.id},{status:201});
  }catch(e){return fail(e instanceof Error?e.message:'Не удалось создать заказ. Повторите попытку.',409);}
}
