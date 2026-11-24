import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { currentUser } from '@/lib/auth';
import { reviewSchema } from '@/lib/validators';
import { sameOrigin, redirectTo } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req))return new Response('Forbidden',{status:403});
  const user=await currentUser();if(!user)return redirectTo(req,'/login');
  const form=await req.formData();const result=reviewSchema.safeParse({productId:form.get('productId'),rating:form.get('rating'),comment:form.get('comment')});
  if(!result.success)return redirectTo(req,'/account');
  const product=await prisma.product.findUnique({where:{id:result.data.productId},select:{slug:true}});
  if(!product)return redirectTo(req,'/catalog');
  const purchased=await prisma.orderItem.findFirst({where:{productId:result.data.productId,order:{userId:user.id,status:'DELIVERED'}}});
  if(!purchased)return redirectTo(req,`/product/${product.slug}?review=error#reviews`);
  const {rating,comment}=result.data;
  await prisma.review.upsert({where:{userId_productId:{userId:user.id,productId:result.data.productId}},update:{rating,comment},create:{userId:user.id,productId:result.data.productId,rating,comment}});
  return redirectTo(req,`/product/${product.slug}?review=success#reviews`);
}
