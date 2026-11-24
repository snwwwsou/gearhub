import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
import { redirectTo, sameOrigin } from '@/lib/http';
export async function POST(req:NextRequest){
  if(!sameOrigin(req)||!await requireAdmin())return new Response('Forbidden',{status:403});
  const form=await req.formData();const id=String(form.get('id')||'');const approved=String(form.get('approved'))==='true';
  if(!id)return redirectTo(req,'/admin/reviews');
  await prisma.review.update({where:{id},data:{approved}}).catch(()=>null);
  return redirectTo(req,'/admin/reviews');
}
