import { NextRequest } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { redirectTo, sameOrigin } from '@/lib/http';
const schema=z.object({name:z.string().trim().min(2).max(80),slug:z.string().regex(/^[a-z0-9-]{2,100}$/)});
export async function POST(req:NextRequest){
  if(!sameOrigin(req)||!await requireAdmin())return new Response('Forbidden',{status:403});
  const form=await req.formData();const action=String(form.get('action')||'');
  try{
    if(action==='create'){const parsed=schema.parse({name:form.get('name'),slug:form.get('slug')});await prisma.category.create({data:parsed});}
    else if(action==='delete'){const id=String(form.get('id')||'');if(!id||await prisma.product.count({where:{categoryId:id}})>0)throw Error('Cannot delete');await prisma.category.delete({where:{id}});}
    else throw Error('Invalid action');
    return redirectTo(req,'/admin/categories');
  }catch{return redirectTo(req,'/admin/categories?error=1');}
}
