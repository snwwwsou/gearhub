import { NextRequest } from 'next/server';
import { OrderStatus, Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { redirectTo, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req)||!await requireAdmin())return new Response('Forbidden',{status:403});
  const form=await req.formData();const orderId=String(form.get('orderId')||'');const status=String(form.get('status')||'');
  if(!orderId||!Object.values(OrderStatus).includes(status as OrderStatus))return redirectTo(req,'/admin/orders?error=1');
  try{
    await prisma.$transaction(async tx=>{
      const order=await tx.order.findUnique({where:{id:orderId},include:{items:true}});if(!order)throw Error('Not found');
      if(order.status===status)return;
      if(order.status==='CANCELLED')throw Error('Cannot reopen cancelled order');
      if(order.status==='DELIVERED'&&status==='CANCELLED')throw Error('Cannot cancel a delivered order');
      if(status==='CANCELLED')for(const item of order.items)await tx.product.update({where:{id:item.productId},data:{stock:{increment:item.quantity}}});
      await tx.order.update({where:{id:orderId},data:{status:status as OrderStatus}});
    },{isolationLevel:Prisma.TransactionIsolationLevel.Serializable});
    return redirectTo(req,'/admin/orders');
  }catch{return redirectTo(req,'/admin/orders?error=1');}
}
