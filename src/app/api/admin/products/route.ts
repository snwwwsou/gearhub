import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { productSchema } from '@/lib/validators';
import { redirectTo, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req))return new Response('Forbidden',{status:403});
  if(!await requireAdmin())return new Response('Forbidden',{status:403});
  const form=await req.formData();const action=String(form.get('action')||'');const id=String(form.get('id')||'');
  if(action==='delete'){
    try{if(!id)return redirectTo(req,'/admin/products?error=1');const used=await prisma.orderItem.count({where:{productId:id}});if(used)await prisma.product.update({where:{id},data:{published:false,stock:0}});else await prisma.product.delete({where:{id}});return redirectTo(req,'/admin/products?ok=1');}catch{return redirectTo(req,'/admin/products?error=1');}
  }
  if(action!=='create'&&action!=='update')return redirectTo(req,'/admin/products?error=1');
  const parsed=productSchema.safeParse({name:form.get('name'),slug:form.get('slug'),description:form.get('description'),categoryId:form.get('categoryId'),priceRub:form.get('priceRub'),oldPriceRub:form.get('oldPriceRub')||'',stock:form.get('stock'),visual:form.get('visual'),accent:form.get('accent'),featured:form.get('featured')==='on',published:form.get('published')==='on'});
  if(!parsed.success)return redirectTo(req,'/admin/products?error=1');
  const {priceRub,oldPriceRub,...other}=parsed.data;
  const data={...other,priceKopecks:priceRub*100,oldPriceKopecks:oldPriceRub===''?null:oldPriceRub*100};
  try{
    const category=await prisma.category.findUnique({where:{id:data.categoryId},select:{id:true}});if(!category)throw Error('Category not found');
    if(action==='create')await prisma.product.create({data});
    else {if(!id)throw Error('Missing id');await prisma.product.update({where:{id},data});}
    return redirectTo(req,'/admin/products?ok=1');
  }catch{return redirectTo(req,'/admin/products?error=1');}
}
